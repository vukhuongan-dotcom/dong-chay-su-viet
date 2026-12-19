import type { Metadata, Viewport } from 'next';
import './fonts.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dòng Chảy Sử Việt — Triển Lãm Scrollytelling Việt Nam Sử Lược',
  description:
    'Hành trình lịch sử Việt Nam kể chuyện theo cuộn dựa trên nguyên tác Việt Nam Sử Lược của Trần Trọng Kim, kết hợp bản đồ cương vực SVG, biểu đồ triều đại và nhạc nền thích ứng.',
};

export const viewport: Viewport = {
  themeColor: '#FAF7F0',
};

const THEME_INIT_SCRIPT = `(function(){try{var t=window.localStorage.getItem('dcsv_theme_v1');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='dark'?'#111318':'#FAF7F0');}}catch(e){}})();`;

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
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="antialiased selection:bg-[var(--accent-cinnabar)] selection:text-[var(--accent-cinnabar-ink)]">
        {children}
      </body>
    </html>
  );
}
