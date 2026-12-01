import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'البُراق | رحلتك تبدأ هنا',
  description: 'منصة البُراق الذكية لحجز التذاكر واكتشاف تجارب لا تُنسى.',
  applicationName: 'البُراق',
  keywords: ['البراق', 'حجز تذاكر', 'فعاليات', 'تجارب'],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
