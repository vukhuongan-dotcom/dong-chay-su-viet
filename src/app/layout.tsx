import type { Metadata } from 'next';
import { Be_Vietnam_Pro, JetBrains_Mono, Newsreader } from 'next/font/google';
import './globals.css';

const newsreader = Newsreader({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display-var',
  display: 'swap',
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans-var',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600'],
  variable: '--font-mono-var',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dòng Chảy Sử Việt — Triển Lãm Scrollytelling Việt Nam Sử Lược',
  description:
    'Hành trình lịch sử Việt Nam kể chuyện theo cuộn dựa trên nguyên tác Việt Nam Sử Lược của Trần Trọng Kim, kết hợp bản đồ cương vực SVG, biểu đồ triều đại và nhạc nền thích ứng.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      data-theme="light"
      data-audio-mood="ambient"
      className={`${newsreader.variable} ${beVietnamPro.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-[var(--accent-cinnabar)] selection:text-[var(--accent-cinnabar-ink)]">
        {children}
      </body>
    </html>
  );
}
