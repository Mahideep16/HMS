import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Vara Hospital — 24-Hour Multi-Specialty & Laparoscopic Center',
  description:
    '24-Hour Multi-Specialty & Laparoscopic Center in Davajigudem, Gannavaram. Minimally invasive surgery, ENT, Orthopedics, Visiting Neurology, and 24/7 Emergency Care.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${playfair.variable}`}>
      <body className="min-h-screen font-sans bg-brand-bg text-brand-text antialiased">
        {children}
      </body>
    </html>
  );
}
