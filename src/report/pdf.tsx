import { readFileSync } from 'node:fs';
import path from 'node:path';
import { Document, Font, Image, Page, StyleSheet, Text, View, renderToBuffer } from '@react-pdf/renderer';
import type { ReactNode } from 'react';
import type { Card as CardData, ProfileRow, Report, Section } from './build';
import { BANDS, FOOTER } from './config';

/*
 * The combined report as an A4 PDF, in the conventions of a formal assessment
 * report: an identification block, numbered sections, score tables with a
 * band profile, plain interpretation text, and a counsellor sign-off. The
 * wording comes unchanged from the counsellor's workbooks (./config).
 */

const ASSETS = path.join(process.cwd(), 'src', 'report', 'assets');
// Loaded from memory: react-pdf mistakes Windows paths (D:\...) for URLs.
const asset = (file: string) => readFileSync(path.join(ASSETS, file));
const font = (file: string) => `data:font/woff;base64,${asset(file).toString('base64')}`;
Font.register({
  family: 'Serif',
  fonts: [
    { src: font('source-serif-4-latin-600-normal.woff'), fontWeight: 600 },
    { src: font('source-serif-4-latin-700-normal.woff'), fontWeight: 700 },
    { src: font('source-serif-4-latin-400-italic.woff'), fontWeight: 400, fontStyle: 'italic' },
  ],
});
Font.register({
  family: 'Inter',
  fonts: [
    { src: font('inter-latin-400-normal.woff'), fontWeight: 400 },
    { src: font('inter-latin-600-normal.woff'), fontWeight: 600 },
    { src: font('inter-latin-700-normal.woff'), fontWeight: 700 },
  ],
});
// Whole words only: no hyphenation.
Font.registerHyphenationCallback((word) => [word]);
const LOGO = { data: asset('logo.jpg'), format: 'jpg' as const };

const C = {
  navy: '#0B2559',
  ink: '#1C2533',
  muted: '#5A6474',
  rule: '#C8CFDB',
  hairline: '#E2E6EE',
  zebra: '#F5F7FA',
  bandStrong: '#DDE4F0',
  accent: '#E8891A',
};
const MARGIN_X = 50;
const CONTENT_W = 595.28 - 2 * MARGIN_X;

const s = StyleSheet.create({
  page: { fontFamily: 'Inter', fontSize: 9.5, lineHeight: 1.45, color: C.ink, paddingTop: 70, paddingBottom: 64, paddingHorizontal: MARGIN_X },
  runningHeader: {
    position: 'absolute',
    top: 26,
    left: MARGIN_X,
    right: MARGIN_X,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingBottom: 6,
    borderBottomWidth: 0.75,
    borderBottomColor: C.navy,
  },
  runningTitle: { fontSize: 8, color: C.muted },
  footer: {
    position: 'absolute',
    bottom: 26,
    left: MARGIN_X,
    right: MARGIN_X,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 6,
    borderTopWidth: 0.5,
    borderTopColor: C.rule,
    fontSize: 7.5,
    color: C.muted,
  },
  h1: { fontFamily: 'Serif', fontWeight: 700, fontSize: 19, color: C.navy, lineHeight: 1.2 },
  h2: { fontFamily: 'Serif', fontWeight: 600, fontSize: 12.5, color: C.navy, marginTop: 18, marginBottom: 7 },
  h3: { fontFamily: 'Serif', fontWeight: 700, fontSize: 11, color: C.navy },
  lead: { fontWeight: 700, color: C.navy },
  intro: { borderLeftWidth: 2, borderLeftColor: C.navy, paddingLeft: 10, marginTop: 10 },
  box: { borderWidth: 0.75, borderColor: C.rule, paddingVertical: 9, paddingHorizontal: 12 },
  th: { fontSize: 7.5, fontWeight: 600, color: 'white', textAlign: 'center' },
  td: { fontSize: 9 },
  note: { fontFamily: 'Serif', fontStyle: 'italic', fontWeight: 400, fontSize: 9, color: C.muted, marginTop: 14 },
});

// ----------------------------------------------------------------------------- page furniture

function RunningHeader({ name }: { name: string }) {
  return (
    <View style={s.runningHeader} fixed>
      {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image has no alt */}
      <Image src={LOGO} style={{ height: 24 }} />
      <Text style={s.runningTitle}>Career Assessment Report · {name}</Text>
    </View>
  );
}

function Footer({ reportId }: { reportId?: string }) {
  return (
    <View style={s.footer} fixed>
      <Text>
        Confidential{reportId ? ` · Report ${reportId}` : ''} · {FOOTER}
      </Text>
      <Text render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`} />
    </View>
  );
}

/** Records the page a section starts on (first render pass) for the contents list. */
function PageMark({ id, marks }: { id: string; marks: Map<string, number> }) {
  return (
    <Text
      style={{ fontSize: 1, height: 1, color: 'white' }}
      render={({ pageNumber }) => {
        if (!marks.has(id)) marks.set(id, pageNumber);
        return ' ';
      }}
    />
  );
}

// ----------------------------------------------------------------------------- score tables

const BAND_SHORT: Record<string, string> = {
  Low: 'Low',
  'Below Average': 'Below avg.',
  Average: 'Average',
  'Above Average': 'Above avg.',
  High: 'High',
};

function HeaderRow({ children }: { children: ReactNode }) {
  return <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: C.navy, paddingVertical: 5 }}>{children}</View>;
}

/** Classic band profile: one column per band, a marker in the student's band. */
function BandTable({ rows, nameHeader }: { rows: ProfileRow[]; nameHeader: string }) {
  const nameW = 150;
  const scoreW = 54;
  const pad = rows.length > 8 ? 3.5 : 5.5;
  return (
    <View style={{ borderWidth: 0.75, borderColor: C.rule }}>
      <HeaderRow>
        <Text style={[s.th, { width: nameW, textAlign: 'left', paddingLeft: 8 }]}>{nameHeader}</Text>
        <Text style={[s.th, { width: scoreW }]}>Score</Text>
        {BANDS.map((b) => (
          <Text key={b} style={[s.th, { flex: 1 }]}>
            {BAND_SHORT[b]}
          </Text>
        ))}
      </HeaderRow>
      {rows.map((r, i) => (
        <View key={r.name} style={{ flexDirection: 'row', backgroundColor: i % 2 ? C.zebra : 'white', borderTopWidth: i ? 0.5 : 0, borderTopColor: C.hairline }}>
          <Text style={[s.td, { width: nameW, paddingLeft: 8, paddingVertical: pad, fontWeight: r.highlight ? 700 : 400 }]}>{r.name}</Text>
          <Text style={[s.td, { width: scoreW, textAlign: 'center', paddingVertical: pad, color: C.muted }]}>
            {r.score} / {r.max}
          </Text>
          {BANDS.map((b) => (
            <View
              key={b}
              style={{
                flex: 1,
                borderLeftWidth: 0.5,
                borderLeftColor: C.hairline,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: r.label === b ? C.bandStrong : undefined,
              }}
            >
              {r.label === b && <View style={{ width: 7, height: 7, borderRadius: 3.5, backgroundColor: C.navy }} />}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

/** Horizontal bar chart with a value axis, for scores without bands. */
function BarTable(props: { rows: ProfileRow[]; nameHeader: string; valueHeader: string; labelHeader: string; ticks: number[]; max: number }) {
  const { rows, nameHeader, valueHeader, labelHeader, ticks, max } = props;
  const nameW = 150;
  const valueW = 44;
  const labelW = 100;
  const inset = 10;
  const chartBox = CONTENT_W - 1.5 - nameW - valueW - labelW;
  const chartW = chartBox - 2 * inset;
  const x = (v: number) => inset + (v / max) * chartW;
  return (
    <View style={{ borderWidth: 0.75, borderColor: C.rule }}>
      <HeaderRow>
        <Text style={[s.th, { width: nameW, textAlign: 'left', paddingLeft: 8 }]}>{nameHeader}</Text>
        <Text style={[s.th, { width: valueW }]}>{valueHeader}</Text>
        <View style={{ width: chartBox, height: 10, position: 'relative' }}>
          {ticks.map((t) => (
            <Text key={t} style={[s.th, { position: 'absolute', left: x(t) - 10, width: 20 }]}>
              {t}
            </Text>
          ))}
        </View>
        <Text style={[s.th, { width: labelW, textAlign: 'left', paddingLeft: 6 }]}>{labelHeader}</Text>
      </HeaderRow>
      {rows.map((r, i) => (
        <View key={r.name} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: i % 2 ? C.zebra : 'white', borderTopWidth: i ? 0.5 : 0, borderTopColor: C.hairline }}>
          <Text style={[s.td, { width: nameW, paddingLeft: 8, paddingVertical: 5.5, fontWeight: r.highlight ? 700 : 400 }]}>{r.name}</Text>
          <Text style={[s.td, { width: valueW, textAlign: 'center', color: C.muted }]}>{r.score}</Text>
          <View style={{ width: chartBox, height: 22, position: 'relative' }}>
            {ticks.map((t) => (
              <View key={t} style={{ position: 'absolute', left: x(t), top: 0, bottom: 0, borderLeftWidth: 0.5, borderLeftColor: C.rule }} />
            ))}
            <View
              style={{
                position: 'absolute',
                left: inset,
                top: 7,
                height: 8,
                width: Math.max(0, Math.min(1, r.bar)) * chartW,
                backgroundColor: r.highlight ? C.navy : '#8C9AB5',
              }}
            />
          </View>
          <Text style={[s.td, { width: labelW, paddingLeft: 6, fontWeight: r.highlight ? 700 : 400 }]}>{r.label ?? '—'}</Text>
        </View>
      ))}
    </View>
  );
}

function ScoreTable({ section }: { section: Section }) {
  switch (section.id) {
    case 'aptitude':
      return <BandTable rows={section.profile} nameHeader="Aptitude" />;
    case 'personality':
      return <BandTable rows={section.profile} nameHeader="Style" />;
    case 'interest':
      return <BarTable rows={section.profile} nameHeader="Interest area" valueHeader="Score" labelHeader="Preference" ticks={[0, 12, 24, 36, 48]} max={48} />;
    case 'stream':
      return <BarTable rows={section.profile} nameHeader="Stream" valueHeader="Fit" labelHeader="Fit band" ticks={[0, 45, 60, 75, 100]} max={100} />;
  }
}

const TABLE_NOTES: Record<Section['id'], string> = {
  aptitude: 'Score = correct answers out of the number of questions. Bands follow the Career Clarity+ scoring table for each test.',
  interest: 'Score = number of times the area was chosen, out of 48. Equal scores share a preference.',
  personality: 'Score = number of times the style was chosen, out of 28. Bands show how strongly a style shows up; no band is good or bad.',
  stream: 'Fit (0–100) combines aptitude (60%) and interest (40%). Moderate Fit from 45, Good Fit from 60, Best Fit from 75.',
};

// ----------------------------------------------------------------------------- sections

function Detail({ card, section, index, number }: { card: CardData; section: Section; index: number; number: string }) {
  const row = section.profile.find((r) => r.name === card.title);
  const title = section.id === 'stream' ? `Recommendation ${card.badge}: ${card.title}` : card.title;
  const score = row ? (section.id === 'stream' ? `Fit ${row.score}` : `${row.score} / ${row.max}`) : null;
  return (
    <View wrap={false} style={{ paddingVertical: 9, borderTopWidth: index ? 0.5 : 0, borderTopColor: C.rule }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 3 }}>
        <Text style={s.h3}>
          {number} {title}
        </Text>
        <Text style={{ fontSize: 8.5, fontWeight: 600, color: C.navy }}>{[card.label, score].filter(Boolean).join(' · ')}</Text>
      </View>
      {card.meaning && (
        <Text style={{ marginTop: 2 }}>
          <Text style={s.lead}>What it means. </Text>
          {card.meaning}
        </Text>
      )}
      <Text style={{ marginTop: 3 }}>
        <Text style={s.lead}>For you. </Text>
        {card.forYou}
      </Text>
      {card.keepInMind && (
        <Text style={{ marginTop: 3 }}>
          <Text style={s.lead}>Keep in mind. </Text>
          {card.keepInMind}
        </Text>
      )}
      {card.subjects && (
        <Text style={{ marginTop: 3 }}>
          <Text style={s.lead}>Typical subjects. </Text>
          {card.subjects}
        </Text>
      )}
    </View>
  );
}

const DETAIL_HEADINGS: Record<Section['id'], string> = {
  aptitude: 'What your results mean',
  interest: 'Your top interest areas',
  personality: 'What your styles mean',
  stream: 'Recommended streams',
};

function SectionTitle({ n, title }: { n: number; title: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'baseline', borderBottomWidth: 0.75, borderBottomColor: C.rule, paddingBottom: 6 }}>
      <Text style={[s.h1, { width: 26 }]}>{n}</Text>
      <Text style={s.h1}>{title}</Text>
    </View>
  );
}

function SectionPage({ report, section, n, marks }: { report: Report; section: Section; n: number; marks: Map<string, number> }) {
  return (
    <Page size="A4" style={s.page}>
      <RunningHeader name={report.student.name} />
      <PageMark id={section.id} marks={marks} />
      <SectionTitle n={n} title={section.title} />
      <Text style={s.intro}>{section.howToRead}</Text>

      <Text style={s.h2}>{n}.1 Score summary</Text>
      <ScoreTable section={section} />
      <Text style={{ fontSize: 7.5, color: C.muted, marginTop: 4 }}>{TABLE_NOTES[section.id]}</Text>

      <View wrap={false}>
        <Text style={s.h2}>{n}.2 Key findings</Text>
        <View style={s.box}>
          {section.summary.map((line, i) => (
            <Text key={i} style={i ? { marginTop: 4 } : {}}>
              {line.lead && <Text style={s.lead}>{line.lead} </Text>}
              {line.text}
            </Text>
          ))}
        </View>
      </View>

      <Text style={s.h2} minPresenceAhead={90}>
        {n}.3 {DETAIL_HEADINGS[section.id]}
      </Text>
      {section.message && <Text style={{ marginBottom: 6 }}>{section.message}</Text>}
      {section.cards.map((card, i) => (
        <Detail key={card.title} card={card} section={section} index={i} number={`${n}.3.${i + 1}`} />
      ))}
      <Text style={s.note} wrap={false}>
        {section.remember}
      </Text>
      <Footer reportId={report.student.reportId} />
    </Page>
  );
}

// ----------------------------------------------------------------------------- cover and review

function DetailsTable({ report }: { report: Report }) {
  const st = report.student;
  const cells: [string, string][] = [
    ['Student name', st.name],
    ['Roll number', st.rollNo ?? '—'],
    ['Class', st.className ?? '—'],
    ['Age / Gender', [st.age ? `${st.age} years` : null, st.gender].filter(Boolean).join(' / ') || '—'],
    ['Assessment date', st.testedOn ?? '—'],
    ['Report date', st.reportDate ?? '—'],
    ['Centre', st.centre ?? '—'],
    ['Counsellor', st.counsellor ?? '—'],
  ];
  const rows: [string, string][][] = [];
  for (let i = 0; i < cells.length; i += 2) rows.push(cells.slice(i, i + 2));
  return (
    <View style={{ borderWidth: 0.75, borderColor: C.rule }}>
      {rows.map((pair, i) => (
        <View key={i} style={{ flexDirection: 'row', borderTopWidth: i ? 0.5 : 0, borderTopColor: C.hairline }}>
          {pair.map(([label, value], j) => (
            <View key={label} style={{ flex: 1, flexDirection: 'row', borderLeftWidth: j ? 0.5 : 0, borderLeftColor: C.hairline }}>
              <Text style={{ width: 92, backgroundColor: C.zebra, paddingVertical: 6, paddingHorizontal: 8, fontSize: 8, fontWeight: 600, color: C.muted }}>{label}</Text>
              <Text style={{ flex: 1, paddingVertical: 6, paddingHorizontal: 8, fontSize: 9.5, fontWeight: label === 'Student name' ? 700 : 400 }}>{value}</Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

const CONTENTS_HINT: Record<Section['id'], string> = {
  aptitude: 'Differential Aptitude Tests: what you can do well',
  interest: 'Interest Record: what you enjoy',
  personality: 'Edwards Personal Preference Schedule: how you like to work',
  stream: 'Streams that suit you after Class 10',
};
const REVIEW_TITLE = 'About this report and counsellor review';

function Cover({ report, starts }: { report: Report; starts: Map<string, number> }) {
  const entries = [
    ...report.sections.map((sec, i) => ({ n: i + 1, title: sec.title, hint: CONTENTS_HINT[sec.id], page: starts.get(sec.id) })),
    { n: report.sections.length + 1, title: REVIEW_TITLE, hint: 'Assessments used, how to use the results, sign-off', page: starts.get('review') },
  ];
  return (
    <Page size="A4" style={[s.page, { paddingTop: 44 }]}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image has no alt */}
        <Image src={LOGO} style={{ width: 150 }} />
        <View style={{ alignItems: 'flex-end', marginTop: 8 }}>
          <Text style={{ fontSize: 7.5, color: C.muted, letterSpacing: 0.8 }}>PSYCHOMETRIC ASSESSMENT</Text>
          {report.student.reportId && <Text style={{ fontSize: 8.5, fontWeight: 600, color: C.navy, marginTop: 3 }}>Report {report.student.reportId}</Text>}
        </View>
      </View>

      <View style={{ marginTop: 56 }}>
        <Text style={[s.h1, { fontSize: 30 }]}>Career Assessment Report</Text>
        <View style={{ width: 48, height: 2.5, backgroundColor: C.accent, marginTop: 12, marginBottom: 12 }} />
        <Text style={{ fontSize: 11, color: C.muted }}>Aptitude, interest and personality assessment, with a stream recommendation for after Class 10</Text>
      </View>

      <Text style={[s.h2, { marginTop: 36 }]}>Student details</Text>
      <DetailsTable report={report} />

      <Text style={[s.h2, { marginTop: 26 }]}>Contents</Text>
      {entries.map((e) => (
        <View key={e.n} style={{ flexDirection: 'row', alignItems: 'flex-end', paddingVertical: 5 }}>
          <Text style={{ width: 20, fontFamily: 'Serif', fontWeight: 700, fontSize: 11, color: C.navy }}>{e.n}</Text>
          <View>
            <Text style={{ fontFamily: 'Serif', fontWeight: 600, fontSize: 11, color: C.navy }}>{e.title}</Text>
            <Text style={{ fontSize: 8, color: C.muted }}>{e.hint}</Text>
          </View>
          <View style={{ flex: 1, borderBottomWidth: 0.75, borderBottomColor: C.rule, borderBottomStyle: 'dotted', marginHorizontal: 6, marginBottom: 3 }} />
          <Text style={{ fontSize: 10, fontWeight: 600, color: C.navy }}>{e.page ?? ''}</Text>
        </View>
      ))}

      <Text style={{ position: 'absolute', left: MARGIN_X, right: MARGIN_X, bottom: 64, fontSize: 8, color: C.muted, lineHeight: 1.5 }}>
        This report is confidential. It is meant for the student, their parents or guardians, and their counsellor, and is best read together with the
        counsellor. Results describe the student at the time of testing: they are a guide for discussion, not a final decision.
      </Text>
      <Footer reportId={report.student.reportId} />
    </Page>
  );
}

const INSTRUMENTS: Record<Section['id'], [string, string, string]> = {
  aptitude: ['Differential Aptitude Tests (DAT)', 'Verbal, numerical, abstract, mechanical and spatial reasoning', '115 questions, timed'],
  interest: ['Interest Record (Dr. R. P. Singh)', 'Liking for seven broad areas of activity', '168 paired choices'],
  personality: ['Edwards Personal Preference Schedule (EPPS)', 'Fifteen personal needs and working styles', '225 paired statements'],
  stream: ['Stream recommendation', 'Combines aptitude and interest results, with personality notes', 'Calculated from the tests above'],
};

function Review({ report, n, marks }: { report: Report; n: number; marks: Map<string, number> }) {
  return (
    <Page size="A4" style={s.page}>
      <RunningHeader name={report.student.name} />
      <PageMark id="review" marks={marks} />
      <SectionTitle n={n} title={REVIEW_TITLE} />

      <Text style={s.h2}>{n}.1 Assessments used</Text>
      <View style={{ borderWidth: 0.75, borderColor: C.rule }}>
        <HeaderRow>
          <Text style={[s.th, { width: 175, textAlign: 'left', paddingLeft: 8 }]}>Assessment</Text>
          <Text style={[s.th, { flex: 1, textAlign: 'left', paddingLeft: 8 }]}>What it measures</Text>
          <Text style={[s.th, { width: 112, textAlign: 'left', paddingLeft: 8 }]}>Format</Text>
        </HeaderRow>
        {report.sections.map((sec, i) => {
          const [name, what, format] = INSTRUMENTS[sec.id];
          return (
            <View key={sec.id} style={{ flexDirection: 'row', backgroundColor: i % 2 ? C.zebra : 'white', borderTopWidth: i ? 0.5 : 0, borderTopColor: C.hairline }}>
              <Text style={[s.td, { width: 175, padding: 6, paddingLeft: 8, fontWeight: 600 }]}>{name}</Text>
              <Text style={[s.td, { flex: 1, padding: 6, paddingLeft: 8 }]}>{what}</Text>
              <Text style={[s.td, { width: 112, padding: 6, paddingLeft: 8, color: C.muted }]}>{format}</Text>
            </View>
          );
        })}
      </View>

      <Text style={s.h2}>{n}.2 How to use this report</Text>
      <Text>
        Aptitude shows what you can do well now, interest shows what you enjoy, and personality shows how you like to work. None of them is a fixed
        label: skills grow with practice, and interests change with experience. Stream suggestions combine aptitude and interest; marks, values,
        family situation and the courses available near you matter too. Read the report with your counsellor and use it to plan your next steps.
      </Text>

      <View wrap={false}>
        <Text style={s.h2}>{n}.3 Counsellor’s remarks</Text>
        <View style={[s.box, { paddingVertical: 4 }]}>
          {Array.from({ length: 6 }, (_, i) => (
            <View key={i} style={{ borderBottomWidth: i < 5 ? 0.5 : 0, borderBottomColor: C.hairline, height: 22 }} />
          ))}
        </View>

        <View style={{ flexDirection: 'row', marginTop: 40, gap: 24 }}>
          {[
            ['Counsellor', report.student.counsellor ?? ''],
            ['Student', report.student.name],
            ['Parent / Guardian', ''],
          ].map(([role, name]) => (
            <View key={role} style={{ flex: 1, borderTopWidth: 0.75, borderTopColor: C.ink, paddingTop: 4 }}>
              <Text style={{ fontSize: 8.5, fontWeight: 600 }}>{role} signature</Text>
              <Text style={{ fontSize: 8, color: C.muted }}>{name ? name : 'Name:'}</Text>
              <Text style={{ fontSize: 8, color: C.muted, marginTop: 6 }}>Date:</Text>
            </View>
          ))}
        </View>
      </View>
      <Footer reportId={report.student.reportId} />
    </Page>
  );
}

function ReportDocument({ report, marks }: { report: Report; marks: Map<string, number> }) {
  return (
    <Document title={`Career Assessment Report – ${report.student.name}`} author="Career Clarity+" creator="Career Clarity+" producer="Career Clarity+">
      <Cover report={report} starts={marks} />
      {report.sections.map((section, i) => (
        <SectionPage key={section.id} report={report} section={section} n={i + 1} marks={marks} />
      ))}
      <Review report={report} n={report.sections.length + 1} marks={marks} />
    </Document>
  );
}

/**
 * Renders twice: the first pass records the page each section starts on,
 * the second prints those numbers in the contents list.
 */
export async function layoutReport(report: Report): Promise<{ pdf: Buffer; starts: Map<string, number> }> {
  const starts = new Map<string, number>();
  await renderToBuffer(<ReportDocument report={report} marks={starts} />);
  const pdf = await renderToBuffer(<ReportDocument report={report} marks={new Map(starts)} />);
  return { pdf, starts };
}

export async function renderReportPdf(report: Report): Promise<Buffer> {
  return (await layoutReport(report)).pdf;
}

/** "asha-rao-career-report.pdf" */
export function reportFileName(name: string) {
  const slug = name
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `${slug || 'student'}-career-report.pdf`;
}
