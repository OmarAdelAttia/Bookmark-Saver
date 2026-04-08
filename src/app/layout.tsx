import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/main.scss';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Bookmark Saver',
  description: 'Save, organize, and find your bookmarks in one place.',
  keywords: ['bookmarks', 'save links', 'organize', 'productivity'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
