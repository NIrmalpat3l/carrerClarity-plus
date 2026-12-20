/**
 * Report rules and wording, generated from the counsellor's workbooks by
 * scripts/import-report-config.py (and from the RIASEC/PPS Word files by
 * scripts/import-cc-tests.py). Edit the sources and rerun the scripts
 * rather than editing these JSON files by hand.
 */
import aptitude from './config/aptitude.json';
import interest from './config/interest.json';
import personality from './config/personality.json';
import stream from './config/stream.json';
import riasec from './config/riasec.json';
import pps from './config/pps.json';

export const BANDS = ['Low', 'Below Average', 'Average', 'Above Average', 'High'] as const;
export type Band = (typeof BANDS)[number];

export const config = { aptitude, interest, personality, stream, riasec, pps };

/** Stored with every generated report so it can be traced to the rules that made it. */
export const REPORT_RULES_VERSION = `stream ${stream.version} · ${aptitude.source} · ${interest.source} · ${personality.source} · ${riasec.source} · ${pps.source}`;

export const FOOTER = aptitude.footer;
