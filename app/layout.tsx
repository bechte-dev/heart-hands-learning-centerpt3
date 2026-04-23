import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Heart & Hands Learning Center',
  description: 'Where Belonging Meets Learning'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
