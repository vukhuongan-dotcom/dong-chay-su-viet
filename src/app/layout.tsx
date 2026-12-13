import type { Metadata } from 'next';
import './fonts.css';
import './globals.css';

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
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-[var(--accent-cinnabar)] selection:text-[var(--accent-cinnabar-ink)]">
        {children}
      </body>
    </html>
  );
}
