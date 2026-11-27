import type { Metadata } from 'next';
import './globals.css';
import DemoModeBar from '@/components/demo/DemoModeBar';

export const metadata: Metadata = {
  title: 'KRISHISETU — From Farm to Fair Markets',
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Manrope:wght@200..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAFAF7] text-[#17231D] font-sans antialiased flex flex-col selection:bg-[#E8F2EC] selection:text-[#164A32]">
        <DemoModeBar />
        <div className="flex-1 flex flex-col">{children}</div>
      </body>
    </html>
  );
}
