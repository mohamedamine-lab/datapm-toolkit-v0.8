import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
  weight: ['500', '600', '700', '800'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DataPM Toolkit — Ship Data Projects Faster',
  description: 'Generate professional project charters, KPI frameworks, data specs, and stakeholder decks in 30 seconds. Built for Data Project Managers.',
  openGraph: {
    title: 'DataPM Toolkit — Ship Data Projects Faster',
    description: 'AI-powered document generation for Data PMs. Professional PMO artifacts in 30 seconds — charters, KPIs, data specs, stakeholder decks.',
    type: 'website',
    url: 'https://datapm-toolkit-v08.vercel.app',
    siteName: 'DataPM Toolkit',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DataPM Toolkit — Ship Data Projects Faster',
    description: 'AI-powered document generation for Data PMs. Professional PMO artifacts in 30 seconds.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable}`}>
      <body className="bg-[#0F172A] text-[#F1F5F9] min-h-screen font-body antialiased">{children}</body>
    </html>
  );
}
