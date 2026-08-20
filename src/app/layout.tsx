import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SVK Downloader — Universal Media & Audio Extractor',
  description: 'Download crisp 1080p/720p MP4 videos, 320kbps MP3 audio, and HD thumbnails from YouTube, Instagram Reels, TikTok, Twitter/X, and Facebook.',
  keywords: ['video downloader', 'youtube downloader', 'instagram reels downloader', 'tiktok no watermark', 'mp3 extractor', 'svk downloader'],
  authors: [{ name: 'Shouvik Das' }],
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#05030c] text-slate-100 min-h-screen flex flex-col selection:bg-cyan-500 selection:text-black antialiased">
        {children}
      </body>
    </html>
  );
}
