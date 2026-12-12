import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans, Allura } from 'next/font/google';
import './globals.css';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const body = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600'],
  display: 'swap',
});

const script = Allura({
  subsets: ['latin'],
  variable: '--font-script',
  weight: '400',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'A Wedding Celebration',
  description: 'Join us as we celebrate a beautiful beginning and a lifetime of memories.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} ${script.variable}`}>
        {children}
      </body>
    </html>
  );
}
