import type { Metadata, Viewport } from 'next';
import { withBasePath } from '@/lib/assetPath';
import './fonts.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dòng Chảy Sử Việt — Triển Lãm Scrollytelling Việt Nam Sử Lược',
  description:
    'Hành trình lịch sử Việt Nam kể chuyện theo cuộn dựa trên nguyên tác Việt Nam Sử Lược của Trần Trọng Kim, kết hợp bản đồ cương vực SVG, biểu đồ triều đại và nhạc nền thích ứng.',
  icons: {
    icon: [
      { url: withBasePath('/favicon.ico'), sizes: 'any' },
    ],
  },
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
  const hero1280 = withBasePath('/images/eras/hero-dong-chay-su-viet.webp');
  const hero768 = withBasePath('/images/eras-768/hero-dong-chay-su-viet.webp');

  return (
    <html
      lang="vi"
      data-theme="light"
      data-audio-mood="ambient"
      suppressHydrationWarning
    >
      <head>
        <link
          rel="preload"
          as="image"
          href={hero1280}
          imageSrcSet={`${hero768} 768w, ${hero1280} 1280w`}
          imageSizes="100vw"
          fetchPriority="high"
        />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="antialiased selection:bg-[var(--accent-cinnabar)] selection:text-[var(--accent-cinnabar-ink)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-[4px] focus:bg-[var(--accent-cinnabar)] focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--accent-cinnabar-ink)]"
        >
          Chuyển tới nội dung chính
        </a>
        {children}
      </body>
    </html>
  );
}
