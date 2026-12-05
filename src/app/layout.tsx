import type { Metadata, Viewport } from 'next';
import { DM_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], style: ['italic'], weight: ['500'], variable: '--font-playfair', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Career Clarity', template: '%s · Career Clarity' },
  description: 'Counsellor-run career assessments. Create a room, share the code, review every student’s report.',
  icons: { icon: '/logo/favicon-32.png' },
};

export const viewport: Viewport = { themeColor: '#002048' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
