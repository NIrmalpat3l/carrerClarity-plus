import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  Document,
  Font,
  Image,
  Page,
  StyleSheet,
  Svg,
  Defs,
  LinearGradient,
  Stop,
  Rect,
  Circle,
  Text,
  View,
  renderToBuffer,
} from '@react-pdf/renderer';
import type { Card as CardData, Report, Section } from './build';
import { sectionPages } from './build';
import { FOOTER } from './config';

/*
 * The combined report as an A4 PDF, laid out after docs/sample_report.pdf and
 * the design rules in the workbooks' Report_Text sheets. Text stays vector
 * text; fonts are embedded.
 */

const ASSETS = path.join(process.cwd(), 'src', 'report', 'assets');
// Loaded from memory: react-pdf mistakes Windows paths (D:\...) for URLs.
const asset = (file: string) => readFileSync(path.join(ASSETS, file));
const font = (file: string) => `data:font/woff;base64,${asset(file).toString('base64')}`;
Font.register({
  family: 'Montserrat',
  fonts: [
    { src: font('montserrat-latin-700-normal.woff'), fontWeight: 700 },
    { src: font('montserrat-latin-800-normal.woff'), fontWeight: 800 },
  ],
});
Font.register({
  family: 'Inter',
  fonts: [
    { src: font('inter-latin-400-normal.woff'), fontWeight: 400 },
    { src: font('inter-latin-700-normal.woff'), fontWeight: 700 },
  ],
});
// Whole words only: no hyphenation.
Font.registerHyphenationCallback((word) => [word]);
const LOGO = { data: asset('logo.jpg'), format: 'jpg' as const };

const C = {
  navy: '#0B2559',
  blue: '#2A62C0',
  lightBlue: '#4A8AE0',
  orange: '#F39C1F',
  box: '#E9EDF9',
  track: '#E1E8F6',
  strongLabel: '#C97A00',
  quietLabel: '#44507A',
  preference: '#3F4756',
  forYou: '#D17F00',
  cardBorder: '#DCE2F3',
  footer: '#44507A',
  rule: '#E4E8F2',
};
const PAGE_W = 595.28;
const MARGIN = 42;
const CONTENT_W = PAGE_W - MARGIN * 2;

const s = StyleSheet.create({
  page: {
    fontFamily: 'Inter',
    fontSize: 10.5,
    color: C.navy,
    paddingTop: 32,
    paddingBottom: 56,
    paddingHorizontal: MARGIN,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  logo: { width: 108 },
  headerRight: { alignItems: 'flex-end' },
  kicker: {
    fontFamily: 'Montserrat',
    fontWeight: 700,
    fontSize: 9,
    color: C.orange,
    letterSpacing: 2.7,
  },
  title: {
    fontFamily: 'Montserrat',
    fontWeight: 800,
    fontSize: 22,
    color: C.navy,
    marginTop: 4,
  },
  heading: {
    fontFamily: 'Montserrat',
    fontWeight: 800,
    fontSize: 11,
    color: C.orange,
    letterSpacing: 2.2,
    marginBottom: 12,
  },
  box: {
    backgroundColor: C.box,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginBottom: 22,
  },
  body: { fontSize: 11.5, lineHeight: 1.5 },
  bold: { fontWeight: 700 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 13 },
  rowName: { fontFamily: 'Montserrat', fontWeight: 700, fontSize: 10.5 },
  rowLabel: { fontFamily: 'Inter', fontWeight: 700, fontSize: 10 },
  card: {
    borderWidth: 1,
    borderColor: C.cardBorder,
    borderRadius: 12,
    paddingVertical: 14,
    paddingLeft: 18,
    paddingRight: 18,
    marginBottom: 10,
    flexDirection: 'row',
  },
  cardTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  cardTitle: {
    fontFamily: 'Montserrat',
    fontWeight: 800,
    fontSize: 15,
    color: C.navy,
    flexShrink: 1,
    paddingRight: 8,
  },
  badge: {
    borderWidth: 1,
    borderColor: C.navy,
    borderRadius: 10,
    paddingVertical: 3,
    paddingHorizontal: 10,
    fontFamily: 'Montserrat',
    fontWeight: 700,
    fontSize: 8.5,
  },
  cardText: { fontSize: 10, lineHeight: 1.5, marginTop: 4 },
  footer: {
    position: 'absolute',
    left: MARGIN,
    right: MARGIN,
    bottom: 26,
    flexDirection: 'row',
    justifyContent: 'space-between',
    fontSize: 9.5,
    color: C.footer,
  },
});

let gradientId = 0;
const nextId = () => `g${++gradientId}`;

function Strip() {
  const id = nextId();
  return (
    <Svg width={PAGE_W} height={8.5} style={{ position: 'absolute', top: 0, left: 0 }} fixed>
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor={C.navy} />
          <Stop offset="0.5" stopColor={C.blue} />
          <Stop offset="1" stopColor={C.orange} />
        </LinearGradient>
      </Defs>
      <Rect x="0" y="0" width={PAGE_W} height={8.5} fill={`url(#${id})`} />
    </Svg>
  );
}

function Footer({ page, total }: { page: number; total: number }) {
  return (
    <View style={s.footer} fixed>
      <Text>{FOOTER}</Text>
      {page > 1 && (
        <Text>
          Page {page} of {total}
        </Text>
      )}
    </View>
  );
}

function Header({ title }: { title: string }) {
  return (
    <View style={s.header}>
      {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image has no alt */}
      <Image src={LOGO} style={s.logo} />
      <View style={s.headerRight}>
        <Text style={s.kicker}>PSYCHOMETRIC REPORT</Text>
        <Text style={s.title}>{title}</Text>
      </View>
    </View>
  );
}

function Bar({ width, value, highlight }: { width: number; value: number; highlight: boolean }) {
  const id = nextId();
  const h = 8;
  const fill = Math.max(0, Math.min(1, value)) * width;
  return (
    <Svg width={width} height={h}>
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor={C.blue} />
          <Stop offset="1" stopColor={highlight ? C.orange : C.lightBlue} />
        </LinearGradient>
      </Defs>
      <Rect x="0" y="0" width={width} height={h} rx={h / 2} ry={h / 2} fill={C.track} />
      {fill > 0 && <Rect x="0" y="0" width={Math.max(fill, h)} height={h} rx={h / 2} ry={h / 2} fill={`url(#${id})`} />}
    </Svg>
  );
}

function Badge({ text, size }: { text: string; size: number }) {
  const id = nextId();
  const d = 34;
  return (
    <View
      style={{
        width: d,
        height: d,
        marginRight: 16,
        marginTop: 6,
        position: 'relative',
      }}
    >
      <Svg width={d} height={d} style={{ position: 'absolute', top: 0, left: 0 }}>
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={C.navy} />
            <Stop offset="1" stopColor={C.blue} />
          </LinearGradient>
        </Defs>
        <Circle cx={d / 2} cy={d / 2} r={d / 2} fill={`url(#${id})`} />
      </Svg>
      <Text
        style={{
          fontFamily: 'Montserrat',
          fontWeight: 800,
          fontSize: size,
          color: 'white',
          textAlign: 'center',
          marginTop: (d - size) / 2 - 1.5,
        }}
      >
        {text}
      </Text>
    </View>
  );
}

const LAYOUT: Record<Section['id'], { name: number; label: number; score: number; badge: number }> = {
  aptitude: { name: 140, label: 98, score: 0, badge: 17 },
  interest: { name: 95, label: 108, score: 28, badge: 17 },
  personality: { name: 120, label: 98, score: 0, badge: 13 },
  stream: { name: 150, label: 84, score: 0, badge: 17 },
};

function Profile({ section }: { section: Section }) {
  const l = LAYOUT[section.id];
  const bar = CONTENT_W - l.name - l.label - l.score - 12;
  // Five to seven rows get the sample's roomy spacing; the 15 personality rows sit closer.
  const gap = section.profile.length > 8 ? 9 : 19;
  return (
    <View style={{ marginBottom: 10 }}>
      <Text style={s.heading}>{section.profileHeading}</Text>
      {section.profile.map((r) => (
        <View key={r.name} style={[s.row, { marginBottom: gap }]}>
          <Text style={[s.rowName, { width: l.name }]}>{r.name}</Text>
          <Bar width={bar} value={r.bar} highlight={r.highlight} />
          {l.score > 0 && <Text style={[s.rowName, { width: l.score, textAlign: 'right', fontWeight: 800 }]}>{r.score}</Text>}
          <Text
            style={[
              s.rowLabel,
              { width: l.label, paddingLeft: l.score ? 6 : 12 },
              {
                color: section.id === 'interest' ? C.preference : r.highlight ? C.strongLabel : C.quietLabel,
              },
              section.id === 'interest' ? { fontWeight: 400 } : {},
            ]}
          >
            {r.label ?? ''}
          </Text>
        </View>
      ))}
    </View>
  );
}

function SummaryBox({ lines }: { lines: Section['summary'] }) {
  return (
    <View style={s.box}>
      {lines.map((line, i) => (
        <Text key={i} style={[s.body, i > 0 ? { marginTop: 6 } : {}]}>
          {line.lead && <Text style={s.bold}>{line.lead} </Text>}
          {line.text}
        </Text>
      ))}
    </View>
  );
}

function ProfilePage({ section, page, total }: { section: Section; page: number; total: number }) {
  return (
    <Page size="A4" style={s.page}>
      <Strip />
      <Header title={section.title} />
      <View style={s.box}>
        <Text style={[s.heading, { marginBottom: 6 }]}>HOW TO READ THIS REPORT</Text>
        <Text style={s.body}>{section.howToRead}</Text>
      </View>
      <Profile section={section} />
      <SummaryBox lines={section.summary} />
      <Footer page={page} total={total} />
    </Page>
  );
}

function CardView({ card, section }: { card: CardData; section: Section }) {
  // Personality cards share one height (150 pt) so four fit on a page, with the text centred.
  const fixed =
    section.id === 'personality'
      ? {
          height: 150,
          paddingVertical: 10,
          marginBottom: 8,
          alignItems: 'center' as const,
        }
      : {};
  return (
    <View style={[s.card, fixed]} wrap={false}>
      <View style={{ flexDirection: 'row', flex: 1 }}>
        <Badge text={card.badge} size={LAYOUT[section.id].badge} />
        <View style={{ flex: 1 }}>
          <View style={s.cardTitleRow}>
            <Text style={[s.cardTitle, section.id === 'personality' ? { fontSize: 14 } : {}]}>{card.title}</Text>
            <Text style={s.badge}>{card.label}</Text>
          </View>
          {card.meaning && (
            <Text style={s.cardText}>
              <Text style={s.bold}>What it means: </Text>
              {card.meaning}
            </Text>
          )}
          <Text style={s.cardText}>
            <Text style={[s.bold, { color: C.forYou }]}>For you: </Text>
            {card.forYou}
          </Text>
          {card.keepInMind && (
            <Text style={s.cardText}>
              <Text style={s.bold}>Keep in mind: </Text>
              {card.keepInMind}
            </Text>
          )}
          {card.subjects && (
            <Text style={s.cardText}>
              <Text style={s.bold}>Subjects: </Text>
              {card.subjects}
            </Text>
          )}
        </View>
      </View>
    </View>
  );
}

function CardPages({ section, firstPage, total }: { section: Section; firstPage: number; total: number }) {
  const chunks: CardData[][] = [];
  for (let i = 0; i < section.cards.length; i += section.cardsPerPage) chunks.push(section.cards.slice(i, i + section.cardsPerPage));
  if (chunks.length === 0) chunks.push([]);
  return (
    <>
      {chunks.map((cards, i) => (
        <Page key={i} size="A4" style={s.page}>
          <Strip />
          <Header title={section.title} />
          <Text style={s.heading}>{section.cardsHeading}</Text>
          {section.message && (
            <View style={s.box}>
              <Text style={s.body}>{section.message}</Text>
            </View>
          )}
          {cards.map((card) => (
            <CardView key={card.title} card={card} section={section} />
          ))}
          {i === chunks.length - 1 && (
            <View style={[s.box, { marginTop: 4 }]} wrap={false}>
              <Text style={[s.body, { fontSize: 10.5 }]}>
                <Text style={s.bold}>Remember: </Text>
                {section.remember.replace(/^Remember:\s*/, '')}
              </Text>
            </View>
          )}
          <Footer page={firstPage + i} total={total} />
        </Page>
      ))}
    </>
  );
}

function studentLine(r: Report) {
  const { age, gender, className } = r.student;
  return [age ? `${age} years` : null, gender, className ? `Class ${className}` : null].filter(Boolean).join(' · ');
}

const COVER_LABELS: Record<Section['id'], string> = {
  aptitude: 'Aptitude',
  interest: 'Interest',
  personality: 'Personality',
  stream: 'Stream Fit',
};

function Cover({ report, starts, total }: { report: Report; starts: number[]; total: number }) {
  return (
    <Page size="A4" style={s.page}>
      <Strip />
      <View style={{ alignItems: 'center', marginTop: 26 }}>
        {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image has no alt */}
        <Image src={LOGO} style={{ width: 200 }} />
        <Text style={[s.kicker, { marginTop: 26 }]}>PSYCHOMETRIC REPORT</Text>
        <Text
          style={[
            s.title,
            {
              fontSize: 30,
              textAlign: 'center',
              marginTop: 10,
              lineHeight: 1.2,
            },
          ]}
        >
          Career Assessment{'\n'}Report
        </Text>
        <Text style={{ fontSize: 11, color: C.quietLabel, marginTop: 12 }}>
          {report.sections.map((x) => COVER_LABELS[x.id]).join(' · ')}
        </Text>
      </View>

      <View
        style={{
          backgroundColor: C.navy,
          borderRadius: 14,
          paddingVertical: 26,
          paddingHorizontal: 30,
          marginTop: 40,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <View style={{ flex: 1, paddingRight: 16 }}>
          <Text
            style={{
              fontFamily: 'Montserrat',
              fontWeight: 800,
              fontSize: 22,
              color: 'white',
            }}
          >
            {report.student.name}
          </Text>
          {studentLine(report) && <Text style={{ fontSize: 10.5, color: '#D8DEEE', marginTop: 8 }}>{studentLine(report)}</Text>}
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={{ fontSize: 10.5, color: '#D8DEEE' }}>Tested</Text>
          <Text
            style={{
              fontFamily: 'Montserrat',
              fontWeight: 800,
              fontSize: 12,
              color: 'white',
              marginTop: 4,
            }}
          >
            {report.student.testedOn ?? '—'}
          </Text>
        </View>
      </View>

      <Text style={[s.heading, { marginTop: 32 }]}>WHAT IS INSIDE</Text>
      {report.sections.map((section, i) => (
        <View
          key={section.id}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 9,
            borderBottomWidth: 1,
            borderBottomColor: C.rule,
          }}
        >
          <Badge text={String(i + 1)} size={11} />
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontFamily: 'Montserrat',
                fontWeight: 800,
                fontSize: 12.5,
              }}
            >
              {section.contentsTitle}
            </Text>
            <Text style={{ fontSize: 9.5, color: C.quietLabel, marginTop: 2 }}>{section.contentsHint}</Text>
          </View>
          <Text
            style={{
              fontFamily: 'Montserrat',
              fontWeight: 800,
              fontSize: 9,
              color: C.orange,
              letterSpacing: 1,
            }}
          >
            PAGE {starts[i]}
          </Text>
        </View>
      ))}
      <Footer page={1} total={total} />
    </Page>
  );
}

function ReportDocument({ report }: { report: Report }) {
  const starts: number[] = [];
  let page = 2;
  for (const section of report.sections) {
    starts.push(page);
    page += sectionPages(section);
  }
  const total = page - 1;
  return (
    <Document
      title={`Career Assessment Report – ${report.student.name}`}
      author="Career Clarity+"
      creator="Career Clarity+"
      producer="Career Clarity+"
    >
      <Cover report={report} starts={starts} total={total} />
      {report.sections.map((section, i) => (
        <SectionPages key={section.id} section={section} first={starts[i]} total={total} />
      ))}
    </Document>
  );
}

function SectionPages({ section, first, total }: { section: Section; first: number; total: number }) {
  return (
    <>
      <ProfilePage section={section} page={first} total={total} />
      <CardPages section={section} firstPage={first + 1} total={total} />
    </>
  );
}

export function renderReportPdf(report: Report): Promise<Buffer> {
  return renderToBuffer(<ReportDocument report={report} />);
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
