import type { Metadata } from 'next';
import { Manrope, DM_Sans } from 'next/font/google';
import './globals.css';
import DemoModeBar from '@/components/demo/DemoModeBar';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dmsans',
  weight: ['400', '500', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'KRISHISETU — From Farm to Fair Markets | Government of Maharashtra',
  description:
    'Strengthening Market Linkages and Price Discovery for Farmers. An intelligent market intelligence, buyer matching, and transaction enablement platform.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-[#FAFAF7] text-[#17231D] font-sans antialiased flex flex-col selection:bg-[#E8F2EC] selection:text-[#164A32]">
        <DemoModeBar />
        <div className="flex-1 flex flex-col">{children}</div>
      </body>
    </html>
  );
}
