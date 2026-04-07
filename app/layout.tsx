import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Wall Calendar — Interactive Date Planner',
  description:
    'A beautiful interactive wall calendar component with date range selection, integrated notes, seasonal themes, and dark mode.',
  keywords: ['calendar', 'planner', 'date picker', 'notes', 'wall calendar'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
