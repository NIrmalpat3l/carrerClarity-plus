/**
 * Turns raw test scores into everything the combined report shows.
 * Pure and deterministic: every rule comes from ./config (the counsellor's
 * workbooks), so the same scores always give the same report.
 */
import type { AptitudeSubtest } from '@/instruments/catalog';
import { BANDS, config, type Band } from './config';

const { aptitude: A, interest: I, personality: P, stream: S, riasec: R, pps: PP } = config;

// ----------------------------------------------------------------------------- input / output types

export interface Student {
  name: string;
  age: number | null;
  gender: string | null;
  className: string | null;
  /** YYYY-MM-DD of the last submitted test. */
  testedOn: string | null;
  rollNo?: string;
  /** Room name: the school, batch or centre the student tested with. */
  centre?: string;
  counsellor?: string;
  /** Stable per student, printed in the footer so a printout can be traced. */
  reportId?: string;
  /** YYYY-MM-DD the report was generated. */
  reportDate?: string;
}

export interface ReportInput {
  student: Student;
  /** Correct answers per aptitude subtest. Only subtests the student finished. */
  aptitude: Partial<Record<AptitudeSubtest, number>>;
  /** Raw score per interest area symbol (A–G), or null if the interest test isn't finished. */
  interest: Record<string, number> | null;
  /** Raw score per EPPS trait code and the consistency score (0–15), or null. */
  personality: { scores: Record<string, number>; consistency: number } | null;
  /** Career Interest Schedule: 0–40 per RIASEC letter (R, I, A, S, E, C), if taken. */
  riasec?: Record<string, number> | null;
  /** Personal Preference Schedule: 0–14 per trait code, if taken. */
  pps?: Record<string, number> | null;
}

export interface ProfileRow {
  name: string;
  /** 0–1. */
  bar: number;
  /** Highlighted rows get the blue-to-orange bar. */
  highlight: boolean;
  label: string | null;
  score?: number;
  max?: number;
}

export interface Card {
  badge: string;
  title: string;
  label: string;
  meaning?: string;
  forYou: string;
  keepInMind?: string;
  subjects?: string;
  /** Further labelled lines, e.g. streams and career tracks for an interest type. */
  more?: { label: string; text: string }[];
}

export interface Section {
  id: 'aptitude' | 'interest' | 'riasec' | 'personality' | 'pps' | 'stream';
  title: string;
  howToRead: string;
  profileHeading: string;
  profile: ProfileRow[];
  /** Lines in the box under the profile; `lead` is printed in bold. */
  summary: { lead: string; text: string }[];
  cardsHeading: string;
  cards: Card[];
  /** Shown instead of cards (stream section when nothing reached Good Fit). */
  message?: string;
  remember: string;
}

export interface StreamFit {
  name: string;
  aptitudeScore: number;
  interestScore: number;
  rawFit: number;
  finalFit: number;
  band: 'Best Fit' | 'Good Fit' | 'Moderate Fit' | 'Low Fit';
  capApplied: boolean;
  eligible: boolean;
  forYou: string;
  keepInMind: string;
}

export interface StreamResult {
  status: 'OK' | 'NO GOOD FIT' | 'NO CLEAR FIT';
  /** All five streams in display order. */
  fits: StreamFit[];
  /** Up to two streams for the detail page. */
  chosen: StreamFit[];
  sentence: string;
  flags: { commerceTie: boolean; commerceWithoutMathsHeldBack: boolean; gated: string[] };
}

export type Release = 'OK to release' | 'OK to release, with counsellor note' | 'HOLD - counsellor review needed';

export interface CounsellorPanel {
  release: Release;
  notes: { level: 'ok' | 'note' | 'hold'; text: string }[];
}

export interface Report {
  student: Student;
  sections: Section[];
  stream: StreamResult | null;
  counsellor: CounsellorPanel;
  /** Tests the report can't include yet. */
  missing: string[];
}

// ----------------------------------------------------------------------------- helpers

/** "A", "A and B", "A, B and C". */
export function joinList(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

const isStrong = (b: Band) => b === 'High' || b === 'Above Average';
const isWeak = (b: Band) => b === 'Low' || b === 'Below Average';

/** High first then Above Average (or Low then Below Average), keeping profile order within a band. */
function pick<T extends { band: Band; name: string }>(rows: T[], first: Band, second: Band): string[] {
  return [...rows.filter((r) => r.band === first), ...rows.filter((r) => r.band === second)].map((r) => r.name);
}

function checkRaw(what: string, raw: number, max: number) {
  if (!Number.isInteger(raw) || raw < 0 || raw > max) throw new Error(`${what}: raw score ${raw} is outside 0–${max}`);
}

/** Round half away from zero to one decimal, like Excel's ROUND (fits are never negative). */
const round1 = (x: number) => Math.round(x * 10 + 1e-9) / 10;

// ----------------------------------------------------------------------------- aptitude

export function aptitudeBand(subtest: AptitudeSubtest, raw: number): Band {
  const def = A.subtests.find((s) => s.id === subtest)!;
  checkRaw(def.name, raw, def.max);
  if (raw === 0) return 'Low'; // 0 is not in the table: the workbook treats it as Low.
  return def.bands.find((b) => raw >= b.min && raw <= b.max)!.band as Band;
}

function aptitudeSection(scores: ReportInput['aptitude']): Section | null {
  const rows = A.subtests
    .filter((s) => scores[s.id as AptitudeSubtest] !== undefined)
    .map((s) => {
      const raw = scores[s.id as AptitudeSubtest]!;
      const band = aptitudeBand(s.id as AptitudeSubtest, raw);
      return { ...s, raw, band };
    });
  if (rows.length === 0) return null;

  const strengths = pick(rows, 'High', 'Above Average');
  const build = pick(rows, 'Low', 'Below Average');
  return {
    id: 'aptitude',
    title: A.title,
    howToRead: rows.length === 5 ? A.howToRead : A.howToRead.replace('5 aptitude areas', `${rows.length} aptitude ${rows.length === 1 ? 'area' : 'areas'}`),
    profileHeading: A.profileHeading,
    profile: rows.map((r) => ({ name: r.name, bar: r.raw / r.max, highlight: isStrong(r.band), label: r.band, score: r.raw, max: r.max })),
    summary: [
      strengths.length
        ? { lead: A.strengths.start, text: `${joinList(strengths)}.` }
        : { lead: A.strengths.start, text: A.strengths.none.replace(A.strengths.start, '').trim() },
      build.length
        ? { lead: A.build.start, text: `${joinList(build)}. ${A.build.end}` }
        : { lead: A.build.start, text: A.build.none.replace(A.build.start, '').trim() },
    ],
    cardsHeading: A.cardsHeading,
    cards: rows.map((r) => ({ badge: r.letter, title: r.name, label: r.band, meaning: r.meaning, forYou: r.forYou[r.band] })),
    remember: A.remember,
  };
}

// ----------------------------------------------------------------------------- interest

/** Dense rank: equal scores share a rank and no rank is skipped (41, 41, 35 → 1, 1, 2). */
function denseRank(score: number, all: number[]) {
  return new Set(all.filter((s) => s > score)).size + 1;
}

function interestSection(scores: Record<string, number>): Section {
  const all = I.areas.map((a) => {
    const raw = scores[a.symbol] ?? 0;
    checkRaw(a.name, raw, a.max);
    return { ...a, raw };
  });
  const raws = all.map((a) => a.raw);
  const rows = all.map((a, order) => {
    const rank = denseRank(a.raw, raws);
    const preference = a.raw > 0 && rank <= 3 ? I.preferences[rank - 1] : null;
    return { ...a, order, rank, preference };
  });
  const profile = [...rows].sort((a, b) => b.raw - a.raw || a.order - b.order);
  const top = rows.filter((r) => r.preference).sort((a, b) => a.rank - b.rank || a.order - b.order);
  const pages = 1 + Math.max(1, Math.ceil(top.length / 3));

  return {
    id: 'interest',
    title: I.title,
    howToRead: I.howToRead,
    profileHeading: I.profileHeading,
    profile: profile.map((r) => ({ name: r.name, bar: r.raw / r.max, highlight: !!r.preference, label: r.preference, score: r.raw, max: r.max })),
    summary: [
      top.length
        ? { lead: I.top.start, text: `${joinList(top.map((r) => r.name))}. ${pages > 2 ? I.top.endManyPages : I.top.endOnePage}` }
        : { lead: I.top.start, text: I.top.none.replace(I.top.start, '').trim() },
    ],
    cardsHeading: I.cardsHeading,
    cards: top.map((r) => ({ badge: String(r.rank), title: r.name, label: r.preference!, meaning: r.meaning, forYou: r.forYou[r.preference as keyof typeof r.forYou] })),
    remember: I.remember,
  };
}

// ----------------------------------------------------------------------------- personality

export function personalityBand(raw: number): Band {
  checkRaw('EPPS trait', raw, P.max);
  return P.bands.find((b) => raw >= b.min && raw <= b.max)!.band as Band;
}

function personalitySection(scores: Record<string, number>): Section {
  const rows = P.traits.map((t) => {
    const raw = scores[t.code] ?? 0;
    return { ...t, raw, band: personalityBand(raw) };
  });
  const strongest = pick(rows, 'High', 'Above Average');
  const quieter = pick(rows, 'Low', 'Below Average');
  return {
    id: 'personality',
    title: P.title,
    howToRead: P.howToRead,
    profileHeading: P.profileHeading,
    profile: rows.map((r) => ({ name: r.name, bar: r.raw / P.max, highlight: isStrong(r.band), label: r.band, score: r.raw, max: P.max })),
    summary: [
      strongest.length
        ? { lead: P.strongest.start, text: `${joinList(strongest)}.` }
        : { lead: P.strongest.start, text: P.strongest.none.replace(P.strongest.start, '').trim() },
      quieter.length
        ? { lead: P.quieter.start, text: `${joinList(quieter)}. ${P.quieter.end}` }
        : { lead: P.quieter.start, text: P.quieter.none.replace(P.quieter.start, '').trim() },
    ],
    cardsHeading: P.cardsHeading,
    cards: rows.map((r) => ({ badge: String(r.raw), title: r.name, label: r.band, meaning: r.meaning, forYou: r.forYou[r.band] })),
    remember: P.remember,
  };
}

// ----------------------------------------------------------------------------- career interest schedule (RIASEC)

export function riasecLevel(raw: number): string {
  checkRaw('RIASEC scale', raw, R.max);
  return R.levels.find((l) => raw >= l.min && raw <= l.max)!.level;
}

/** The section, and the types tied at the edge of the Holland code (for the counsellor). */
export function riasecSection(scores: Record<string, number>): { section: Section; tie: string[] } {
  const rows = R.types.map((t, order) => {
    const raw = scores[t.symbol] ?? 0;
    return { ...t, order, raw, level: riasecLevel(raw) };
  });
  // Highest first; equal scores keep R-I-A-S-E-C order (the key breaks ties with aptitude, which the counsellor does).
  const sorted = [...rows].sort((a, b) => b.raw - a.raw || a.order - b.order);
  const code = sorted.slice(0, 3).filter((r) => r.raw > 0);
  const edge = sorted[2];
  const tie = edge && edge.raw > 0 ? sorted.filter((r) => r.raw === edge.raw).map((r) => r.name) : [];
  const inCode = new Set(code.map((r) => r.symbol));

  return {
    tie: tie.length > 1 && sorted[3]?.raw === edge.raw ? tie : [],
    section: {
      id: 'riasec',
      title: R.title,
      howToRead: R.howToRead,
      profileHeading: 'YOUR INTEREST TYPES',
      profile: sorted.map((r) => ({ name: r.name, bar: r.raw / R.max, highlight: inCode.has(r.symbol), label: r.level, score: r.raw, max: R.max })),
      summary: [
        code.length
          ? { lead: R.code.lead, text: `${code.map((r) => r.symbol).join('-')} (${joinList(code.map((r) => r.name))}). ${R.code.end}` }
          : { lead: R.code.lead, text: R.code.none },
      ],
      cardsHeading: R.cardsHeading,
      cards: code.map((r, i) => ({
        badge: String(i + 1),
        title: r.name,
        label: r.level,
        meaning: r.meaning,
        forYou: R.forYou[r.level as keyof typeof R.forYou],
        more: [
          { label: 'Streams after Class 10.', text: r.streams },
          { label: 'Career tracks.', text: r.careers },
        ],
      })),
      remember: R.remember,
    },
  };
}

// ----------------------------------------------------------------------------- personal preference schedule (PPS)

export function ppsBand(raw: number): Band {
  checkRaw('PPS trait', raw, PP.max);
  return PP.bands.find((b) => raw >= b.min && raw <= b.max)!.band as Band;
}

function ppsSection(scores: Record<string, number>): Section {
  // Traits shared with the EPPS use its wording; the PPS adds its own (Assertiveness).
  const rows = [...P.traits, ...PP.extraTraits]
    .filter((t) => t.code in scores)
    .map((t) => {
      const raw = scores[t.code];
      return { ...t, raw, band: ppsBand(raw) };
    });
  const strongest = pick(rows, 'High', 'Above Average');
  const quieter = pick(rows, 'Low', 'Below Average');
  return {
    id: 'pps',
    title: PP.title,
    howToRead: PP.howToRead,
    profileHeading: P.profileHeading,
    profile: rows.map((r) => ({ name: r.name, bar: r.raw / PP.max, highlight: isStrong(r.band), label: r.band, score: r.raw, max: PP.max })),
    summary: [
      strongest.length
        ? { lead: P.strongest.start, text: `${joinList(strongest)}.` }
        : { lead: P.strongest.start, text: P.strongest.none.replace(P.strongest.start, '').trim() },
      quieter.length
        ? { lead: P.quieter.start, text: `${joinList(quieter)}. ${P.quieter.end}` }
        : { lead: P.quieter.start, text: P.quieter.none.replace(P.quieter.start, '').trim() },
    ],
    cardsHeading: PP.cardsHeading,
    cards: rows.map((r) => ({ badge: String(r.raw), title: r.name, label: r.band, meaning: r.meaning, forYou: r.forYou[r.band] })),
    remember: PP.remember,
  };
}

// ----------------------------------------------------------------------------- stream engine

const STREAM_APTITUDES = ['verbal', 'numerical', 'abstract', 'spatial', 'mechanical'] as const;
const pointsOf = (bandIndex: number) => S.bandPoints[bandIndex];
/** Index of the band whose lowest raw score is the largest one not above `raw` (Excel MATCH type 1). */
const bandIndex = (starts: number[], raw: number) => starts.reduce((idx, start, i) => (raw >= start ? i : idx), 0);
/** Sign used to pick report lines: −2 … +2. */
const signOf = (points: number) => (points - 50) / 25;

export interface StreamInput {
  aptitude: Record<AptitudeSubtest, number>;
  interest: Record<string, number>;
  personality: Record<string, number>;
}

export function streamEngine(input: StreamInput): StreamResult & { interestGap: number } {
  // Step 1: bands and points.
  const apt = Object.fromEntries(
    STREAM_APTITUDES.map((k) => {
      const norm = S.aptitudeNorms[k];
      const raw = input.aptitude[k];
      checkRaw(k, raw, norm.max);
      const idx = bandIndex(norm.starts, raw);
      return [k, { band: BANDS[idx], points: pointsOf(idx) }];
    }),
  ) as Record<(typeof STREAM_APTITUDES)[number], { band: Band; points: number }>;

  const epps = Object.fromEntries(
    S.eppsLines.map((l) => {
      const code = P.traits.find((t) => t.name === l.trait)!.code;
      const raw = input.personality[code] ?? 0;
      checkRaw(l.trait, raw, P.max);
      return [l.trait, pointsOf(bandIndex(S.eppsStarts, raw))];
    }),
  );

  // Step 3: interest ranks (standard competition: 1, 1, 3) and points.
  const interestNames = I.areas.map((a) => a.name);
  const interestRaw = I.areas.map((a) => {
    const raw = input.interest[a.symbol] ?? 0;
    checkRaw(a.name, raw, a.max);
    return raw;
  });
  const interestPoints = Object.fromEntries(
    interestNames.map((name, i) => {
      const rank = 1 + interestRaw.filter((r) => r > interestRaw[i]).length;
      return [name, S.rankPoints[rank - 1] ?? 0];
    }),
  );
  const sortedRaw = [...interestRaw].sort((a, b) => b - a);
  const interestGap = sortedRaw[2] - sortedRaw[3];

  const numerical = apt.numerical;
  const fits = S.streams.map((stream, index) => {
    const aw = stream.aptitudeWeights as Record<string, number>;
    const iw = stream.interestWeights as Record<string, number>;

    // Step 2: aptitude score 0–100.
    const weightSum = STREAM_APTITUDES.reduce((s, k) => s + aw[k], 0);
    const aptitudeScore = STREAM_APTITUDES.reduce((s, k) => s + aw[k] * apt[k].points, 0) / weightSum;

    // Step 4: interest score 0–100, against the best this stream could score.
    const w = Object.values(iw).sort((a, b) => b - a);
    const maxPossible = S.rankPoints[0] * w[0] + S.rankPoints[1] * w[1] + S.rankPoints[2] * w[2];
    const interestScore = Math.min(100, (100 * interestNames.reduce((s, n) => s + iw[n] * interestPoints[n], 0)) / maxPossible);

    // Steps 5–6: fit, numerical gate, band.
    const rawFit = S.aptitudeShare * aptitudeScore + (1 - S.aptitudeShare) * interestScore;
    const capCode = stream.numericalCap[numerical.band] as keyof typeof S.capValues;
    const cap = S.capValues[capCode] ?? 100;
    const finalFit = round1(Math.min(rawFit, cap));
    const band: StreamFit['band'] =
      finalFit >= S.fitBands.best ? 'Best Fit' : finalFit >= S.fitBands.good ? 'Good Fit' : finalFit >= S.fitBands.moderate ? 'Moderate Fit' : 'Low Fit';

    // Step 7: eligible for the detail page.
    const eligible = finalFit >= S.page2MinimumFit && numerical.points < stream.leaveOutAtNumericalPoints;

    // Report lines.
    const aptValues = STREAM_APTITUDES.map((k) => (aw[k] >= S.aptitudeLineMinWeight ? aw[k] * signOf(apt[k].points) : 0));
    const eppsValues = S.eppsLines.map((l) => {
      const relevance = (l.relevance as Record<string, number>)[stream.name];
      const direction = l.favourable === 'High' ? 1 : -1;
      return relevance * direction * signOf(epps[l.trait]);
    });
    const best = (v: number[]) => (Math.max(...v) > 0 ? v.indexOf(Math.max(...v)) : -1);
    const worst = (v: number[]) => (Math.min(...v) < 0 ? v.indexOf(Math.min(...v)) : -1);
    const aS = best(aptValues);
    const aW = worst(aptValues);
    const eS = best(eppsValues);
    const eW = worst(eppsValues);
    const matched = interestNames.filter((n) => iw[n] > 0 && interestPoints[n] > 0);
    const interestLine = matched.length ? S.lines.interestMatch.replace('{list}', matched.join(', ')) : '';
    const interestCaution = matched.length ? '' : S.lines.interestNoMatch;

    const forYou = [interestLine, aS >= 0 ? S.aptitudeLines[STREAM_APTITUDES[aS]].strong : '', eS >= 0 ? S.eppsLines[eS].strong : '']
      .filter(Boolean)
      .join(' ');
    const keepInMind = [aW >= 0 ? S.aptitudeLines[STREAM_APTITUDES[aW]].weak : '', eW >= 0 ? S.eppsLines[eW].weak : '', interestCaution]
      .filter(Boolean)
      .join(' ');

    return {
      index,
      name: stream.name,
      aptitudeScore,
      interestScore,
      rawFit,
      finalFit,
      band,
      capApplied: round1(rawFit) > cap,
      eligible,
      forYou: forYou || S.lines.noStandout,
      keepInMind: keepInMind || S.lines.noCaution,
    };
  });

  // Step 8: order — fit, then aptitude score, then workbook order.
  const order = (a: (typeof fits)[number], b: (typeof fits)[number]) =>
    b.finalFit - a.finalFit || b.aptitudeScore - a.aptitudeScore || a.index - b.index;
  const display = [...fits].sort(order);
  const eligible = display.filter((f) => f.eligible);

  // Step 9: Commerce tie-break.
  const withMaths = fits.find((f) => f.name === 'Commerce with Maths')!;
  const withoutMaths = fits.find((f) => f.name === 'Commerce without Maths')!;
  const tieActive = withMaths.eligible && withoutMaths.eligible && Math.abs(withMaths.finalFit - withoutMaths.finalFit) < S.commerceTieGap;
  let commerceTie = false;
  if (tieActive) {
    const preferred = numerical.points >= 75 ? withMaths : numerical.points <= 25 ? withoutMaths : null;
    if (preferred) {
      const other = preferred === withMaths ? withoutMaths : withMaths;
      const i = eligible.indexOf(preferred);
      const j = eligible.indexOf(other);
      if (j < i) [eligible[i], eligible[j]] = [eligible[j], eligible[i]];
    } else {
      commerceTie = true;
    }
  }

  const chosen = eligible.slice(0, 2);
  const highest = Math.max(...fits.map((f) => f.finalFit));
  const status: StreamResult['status'] = eligible.length > 0 ? 'OK' : highest < S.fitBands.moderate ? 'NO CLEAR FIT' : 'NO GOOD FIT';
  const sentence =
    status === 'OK'
      ? chosen.length === 2
        ? S.lines.bestFitTwo.replace('{A}', chosen[0].name).replace('{B}', chosen[1].name)
        : S.lines.bestFitOne.replace('{A}', chosen[0].name)
      : status === 'NO CLEAR FIT'
        ? S.lines.noClearFit
        : S.lines.noGoodFit;

  const strip = ({ index: _i, ...f }: (typeof fits)[number]): StreamFit => f;
  return {
    status,
    fits: display.map(strip),
    chosen: chosen.map(strip),
    sentence,
    interestGap,
    flags: {
      commerceTie,
      commerceWithoutMathsHeldBack: withoutMaths.finalFit >= S.page2MinimumFit && !withoutMaths.eligible,
      gated: fits.filter((f) => f.capApplied).map((f) => f.name),
    },
  };
}

function streamSection(result: StreamResult): Section {
  return {
    id: 'stream',
    title: S.title,
    howToRead: S.howToRead,
    profileHeading: S.profileHeading,
    profile: result.fits.map((f) => ({
      name: f.name,
      bar: f.finalFit / 100,
      highlight: f.band === 'Best Fit' || f.band === 'Good Fit',
      label: f.band,
      score: f.finalFit,
      max: 100,
    })),
    summary:
      result.status === 'OK'
        ? [
            { lead: result.sentence.slice(0, result.sentence.indexOf(':') + 1), text: result.sentence.slice(result.sentence.indexOf(':') + 1).trim() },
            { lead: '', text: S.nextPage },
          ]
        : [{ lead: '', text: result.sentence }],
    cardsHeading: S.cardsHeading,
    cards: result.chosen.map((f, i) => ({
      badge: String(i + 1),
      title: f.name,
      label: f.band,
      meaning: S.streams.find((s) => s.name === f.name)!.meaning,
      forYou: f.forYou,
      keepInMind: f.keepInMind,
      subjects: S.streams.find((s) => s.name === f.name)!.subjects,
    })),
    message: result.status === 'OK' ? undefined : result.sentence,
    remember: S.remember,
  };
}

// ----------------------------------------------------------------------------- whole report

export function buildReport(input: ReportInput): Report {
  const sections: Section[] = [];
  const missing: string[] = [];
  const notes: CounsellorPanel['notes'] = [];
  let hold = false;
  let note = false;

  const apt = aptitudeSection(input.aptitude);
  if (apt) sections.push(apt);
  const missingApt = A.subtests.filter((s) => input.aptitude[s.id as AptitudeSubtest] === undefined).map((s) => s.name);
  missing.push(...missingApt);

  if (input.interest) sections.push(interestSection(input.interest));
  else missing.push('Interest Inventory');

  if (input.riasec) {
    const { section, tie } = riasecSection(input.riasec);
    sections.push(section);
    if (tie.length) {
      note = true;
      notes.push({
        level: 'note',
        text: `Holland code tie: ${joinList(tie)} have the same Career Interest Schedule score. The code lists them in R-I-A-S-E-C order; the key asks you to choose using the aptitude results.`,
      });
    }
  }

  if (input.personality) {
    sections.push(personalitySection(input.personality.scores));
    const c = input.personality.consistency;
    if (c < S.consistencyMinimum) {
      hold = true;
      notes.push({ level: 'hold', text: `Personality answers are inconsistent (${c}/15). Review with the student before releasing the report.` });
    } else {
      notes.push({ level: 'ok', text: `Personality consistency OK (${c}/15).` });
    }
  } else {
    missing.push('Personal Preferences');
  }

  if (input.pps) sections.push(ppsSection(input.pps));

  let stream: StreamResult | null = null;
  if (missingApt.length === 0 && input.interest && input.personality) {
    const result = streamEngine({ aptitude: input.aptitude as Record<AptitudeSubtest, number>, interest: input.interest, personality: input.personality.scores });
    stream = result;
    sections.push(streamSection(result));

    if (result.interestGap <= S.interestBorderlineGap) {
      note = true;
      notes.push({ level: 'note', text: `Interests are borderline: the 3rd and 4th interest scores are only ${result.interestGap} points apart.` });
    }
    if (result.status === 'NO CLEAR FIT') {
      note = true;
      notes.push({ level: 'note', text: `No clear fit: every stream is below ${S.fitBands.moderate}.` });
    } else if (result.status === 'NO GOOD FIT') {
      note = true;
      notes.push({ level: 'note', text: `No stream reached Good Fit (${S.fitBands.good}). The student sees a message instead of stream cards.` });
    }
    if (result.flags.commerceTie) {
      note = true;
      notes.push({ level: 'note', text: `Both Commerce streams are within ${S.commerceTieGap} points and Numerical is Average. Decide their order with the student.` });
    }
    if (result.flags.gated.length) notes.push({ level: 'note', text: `Numerical gate lowered: ${result.flags.gated.join(', ')}.` });
    if (result.flags.commerceWithoutMathsHeldBack) notes.push({ level: 'note', text: 'Commerce without Maths is held back because Numerical is high, so it appears in the fit profile only.' });
  } else {
    note = true;
    notes.push({ level: 'note', text: `No stream recommendation yet: it needs every test. Still to finish: ${missing.join(', ')}.` });
  }

  return {
    student: input.student,
    sections,
    stream,
    missing,
    counsellor: {
      release: hold ? 'HOLD - counsellor review needed' : note ? 'OK to release, with counsellor note' : 'OK to release',
      notes,
    },
  };
}
