import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CareSphere HMS — Smart Hospital Management System',
  description: 'Enterprise commercial hospital management system for multispeciality hospitals.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans bg-brand-bg text-brand-text antialiased">
        {children}
      </body>
    </html>
  );
}
