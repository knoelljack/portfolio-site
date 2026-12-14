import type { Metadata, Viewport } from 'next';
import { Fragment_Mono, Funnel_Sans } from 'next/font/google';
import './globals.css';

const sans = Funnel_Sans({
  subsets: ['latin'],
  variable: '--font-funnel',
  display: 'swap',
});

const mono = Fragment_Mono({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-fragment',
  display: 'swap',
});

const title = 'Jack Knoell — Portfolio';

const description =
  'Front-end engineer based in California. Interfaces and the systems behind them — Northern Trust, CareDx, Vanguard Renewables, Edenspiekermann.';

export const metadata: Metadata = {
  metadataBase: new URL('https://jackknoell.dev'),
  title,
  description,
  openGraph: {
    title,
    description,
    url: 'https://jackknoell.dev',
    siteName: 'Jack Knoell',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: '#fbfbfa',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
