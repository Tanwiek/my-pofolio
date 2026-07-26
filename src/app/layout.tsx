import type { Metadata } from 'next';
import './globals.css';
import { AnalyticsTracker } from '@/components/visual/AnalyticsTracker';

export const metadata: Metadata = {
  title: 'Tanwie Keron | Dual-Path Portfolio Management System',
  description: 'Enterprise Portfolio Management System for Software Engineering & Data Science',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ backgroundColor: '#030611', color: '#f1f5f9' }}>
      <body
        className="bg-[#030611] text-slate-100 antialiased selection:bg-blue-500 selection:text-white min-h-screen"
        style={{ backgroundColor: '#030611', color: '#f1f5f9', margin: 0, padding: 0 }}
      >
        <AnalyticsTracker />
        {children}
      </body>
    </html>
  );
}
