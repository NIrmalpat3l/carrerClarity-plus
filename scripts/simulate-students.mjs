/**
 * Simulates a batch of students taking a room's tests, to check the site under load.
 *
 *   node scripts/simulate-students.mjs "<room join link>" [options]
 *
 *   --students N      how many students (default 10)
 *   --ramp S          spread their joins over S seconds (default 30), like a class arriving
 *   --think A-B       seconds each student waits before answering (default 2-5)
 *   --prefix TEXT     roll number prefix (default BOT); names are "Load Test 001", …
 *   --show            show the browser windows (default: hidden)
 *
 * Each simulated student opens the join link, fills in the join form, then takes every test in
 * order: Start (or Start section, after the directions), choosing the FIRST option on every
 * question, then Finish and Submit, until the "All done" page. It runs real (hidden) Chrome
 * pages, so joining, autosave, timed sections, mandatory submits and sign-out are all exercised.
 *
 * At the end it prints how many students finished, any errors, and how long the server took
 * to answer (autosaves and page actions), so you can see whether it slows down under load.
 *
 * Needs: npm install (playwright is a dev dependency) and once: npx playwright install chromium
 * Afterwards delete the room on the counsellor page to remove the test students.
 */
import { chromium } from 'playwright';

// ----------------------------------------------------------------------------- options

const args = process.argv.slice(2);
const link = args.find((a) => !a.startsWith('--') && /^https?:\/\//.test(a));
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : fallback;
};
if (!link || !new URL(link).searchParams.get('code')) {
  console.error('Give the room join link, e.g.  node scripts/simulate-students.mjs "https://…/join?code=ABC123" --students 50');
  process.exit(1);
}
const STUDENTS = Number(opt('students', 10));
const RAMP_S = Number(opt('ramp', 30));
const [THINK_MIN, THINK_MAX] = opt('think', '2-5').split('-').map(Number);
const PREFIX = opt('prefix', 'BOT');
const SHOW = args.includes('--show');

// ----------------------------------------------------------------------------- measurements

const timings = { autosave: [], action: [], page: [] };
const errors = [];
const state = { joined: 0, finished: 0, tests: 0 };
const started = Date.now();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const think = () => sleep(1000 * (THINK_MIN + Math.random() * (THINK_MAX - THINK_MIN)));
const pct = (list, p) => {
  if (!list.length) return '-';
  const sorted = [...list].sort((a, b) => a - b);
  return `${Math.round(sorted[Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length))])} ms`;
};

function watch(page) {
  page.on('requestfinished', async (req) => {
    const t = req.timing();
    if (t.responseEnd < 0) return;
    const url = new URL(req.url());
    if (url.pathname.endsWith('/answers')) timings.autosave.push(t.responseEnd);
    else if (req.method() === 'POST') timings.action.push(t.responseEnd); // join, start, submit
    else if (req.resourceType() === 'document') timings.page.push(t.responseEnd);
  });
  page.on('response', (res) => {
    if (res.status() >= 500 || (res.status() >= 400 && res.status() !== 404)) errors.push(`HTTP ${res.status()} ${new URL(res.url()).pathname}`);
  });
}

// ----------------------------------------------------------------------------- one student

async function student(browser, n) {
  const id = String(n).padStart(3, '0');
  const context = await browser.newContext();
  const page = await context.newPage();
  page.setDefaultTimeout(60_000);
  watch(page);
  const log = (msg) => console.log(`[${((Date.now() - started) / 1000).toFixed(0).padStart(4)}s] ${PREFIX}${id} ${msg}`);

  try {
    // Join.
    await page.goto(link);
    await page.fill('input[name="name"]', `Load Test ${id}`);
    await page.fill('input[name="rollNo"]', `${PREFIX}${id}`);
    await page.fill('input[name="className"]', '10');
    await page.fill('input[name="age"]', '15');
    await page.selectOption('select[name="gender"]', n % 2 ? 'Male' : 'Female');
    await page.selectOption('select[name="stream"]', 'General');
    await Promise.all([page.waitForURL(/\/test(\?|$)/), page.getByRole('button', { name: 'Join room' }).click()]);
    state.joined++;
    log('joined');

    // Take tests until signed out.
    for (let guard = 0; guard < 50; guard++) {
      if (page.url().includes('/done')) break;
      const next = page.getByRole('main').getByRole('button', { name: 'Start', exact: true }).or(page.getByRole('main').getByRole('link', { name: /^(Start|Resume)$/ })).first();
      if (!(await next.count())) {
        const message = (await page.locator('[role="status"], [role="alert"]').allTextContents()).join(' ').trim();
        throw new Error(`no test to start on ${page.url()}${message ? `: ${message}` : ''}`);
      }
      await Promise.all([page.waitForURL(/\/test\/[a-z_]+/), next.click()]);
      await takeTest(page, log);
    }
    if (!page.url().includes('/done')) throw new Error(`stopped at ${page.url()}`);
    state.finished++;
    log('finished all tests');
  } catch (e) {
    errors.push(`${PREFIX}${id}: ${e.message.split('\n')[0]}`);
    log(`ERROR ${e.message.split('\n')[0]}`);
  } finally {
    await context.close();
  }
}

async function takeTest(page, log) {
  const test = page.url().split('/test/')[1].split('?')[0];

  // Timed sections open on their directions: the timer starts here.
  const startSection = page.getByRole('button', { name: 'Start section' });
  if (await startSection.isVisible().catch(() => false)) {
    await think();
    await Promise.all([page.waitForSelector('fieldset'), startSection.click()]);
  }
  await page.waitForSelector('fieldset');
  const begin = page.getByRole('button', { name: 'Begin' });
  if (await begin.isVisible().catch(() => false)) await begin.click();
  log(`started ${test}`);

  const onTest = () => page.url().includes(`/test/${test}`);
  for (let q = 0; q < 300 && onTest(); q++) {
    await think();
    if (!onTest()) break; // a timed section ran out and was submitted
    const finish = page.getByRole('button', { name: /Finish test/ });
    const progress = await page.locator('header p.text-xs').first().textContent().catch(() => '');
    const [, , total, answered] = progress.match(/Question (\d+) of (\d+) · (\d+) answered/) ?? [];

    if (total && answered === total && (await finish.isVisible())) {
      await finish.click();
      await Promise.all([
        page.waitForURL((url) => !url.pathname.startsWith(`/test/${test}`), { timeout: 90_000 }),
        page.getByRole('dialog').getByRole('button', { name: 'Submit' }).click(),
      ]);
      break;
    }
    // Choose the first option of the question on screen (the runner then moves on by itself).
    await page.locator('fieldset label').first().click();
    await sleep(400);
  }
  state.tests++;
  log(`submitted ${test}`);
}

// ----------------------------------------------------------------------------- run

const browser = await chromium.launch({ headless: !SHOW });
console.log(`Simulating ${STUDENTS} students on ${new URL(link).origin}, joining over ${RAMP_S}s, ${THINK_MIN}-${THINK_MAX}s per answer.\n`);

const progress = setInterval(() => {
  console.log(`--- ${((Date.now() - started) / 60000).toFixed(1)} min: ${state.joined} joined, ${state.tests} tests submitted, ${state.finished} finished, ${errors.length} errors, autosave p95 ${pct(timings.autosave, 95)}`);
}, 30_000);

await Promise.all(
  Array.from({ length: STUDENTS }, (_, i) => sleep((RAMP_S * 1000 * i) / Math.max(1, STUDENTS)).then(() => student(browser, i + 1))),
);
clearInterval(progress);
await browser.close();

const minutes = ((Date.now() - started) / 60000).toFixed(1);
console.log(`
================ RESULT (${minutes} min) ================
Students finished : ${state.finished} / ${STUDENTS}   (joined ${state.joined})
Tests submitted   : ${state.tests}
Server response   : median / p95 / slowest
  autosave        : ${pct(timings.autosave, 50)} / ${pct(timings.autosave, 95)} / ${pct(timings.autosave, 100)}   (${timings.autosave.length} saves)
  join/start/submit: ${pct(timings.action, 50)} / ${pct(timings.action, 95)} / ${pct(timings.action, 100)}   (${timings.action.length} actions)
  page loads      : ${pct(timings.page, 50)} / ${pct(timings.page, 95)} / ${pct(timings.page, 100)}   (${timings.page.length} pages)
Errors            : ${errors.length}`);
const counts = errors.reduce((m, e) => m.set(e, (m.get(e) ?? 0) + 1), new Map());
for (const [e, n] of [...counts].slice(0, 20)) console.log(`  ${n}× ${e}`);
process.exit(errors.length ? 1 : 0);
