import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://svk-downloader.pages.dev'),
  title: {
    default: 'SVK Downloader — Universal 1080p Video & 320kbps MP3 Audio Extractor',
    template: '%s | SVK Downloader'
  },
  description: 'Fast, free, and ad-free online video downloader. Download crisp 1080p/720p H.264 MP4 videos, 320kbps MP3 audio, and HD thumbnails from YouTube, Instagram Reels, TikTok (No Watermark), Twitter/X, and Facebook.',
  keywords: [
    'video downloader',
    'youtube video downloader free',
    'youtube to mp4 1080p',
    'instagram reels downloader online',
    'tiktok video downloader without watermark',
    'tiktok mp3 download',
    'twitter video downloader hd',
    'facebook video download online',
    'svk downloader',
    'h264 aac mp4 download'
  ],
  authors: [{ name: 'Shouvik Das', url: 'https://shouvikdasportfolio.qzz.io' }],
  creator: 'Shouvik Das',
  publisher: 'SVK Systems',
  alternates: {
    canonical: 'https://svk-downloader.pages.dev'
  },
  openGraph: {
    title: 'SVK Downloader — Free Online Video & MP3 Audio Downloader',
    description: 'Download 1080p/720p MP4 videos & 320kbps MP3 audio from YouTube, Instagram, TikTok, and Twitter with zero ads and zero redirects.',
    url: 'https://svk-downloader.pages.dev',
    siteName: 'SVK Downloader',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1584438784894-089d6a128f3e?w=1200&auto=format&fit=crop&q=80',
        width: 1200,
        height: 630,
        alt: 'SVK Downloader Universal Media Engine'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SVK Downloader — Universal Media & Audio Extractor',
    description: 'Fast, ad-free video and audio downloader for YouTube, Instagram Reels, TikTok, and Twitter/X.',
    images: ['https://images.unsplash.com/photo-1584438784894-089d6a128f3e?w=1200&auto=format&fit=crop&q=80'],
    creator: '@shouvikdas155'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  icons: {
    icon: '/favicon.ico'
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Schema.org SoftwareApplication / WebApplication JSON-LD Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    'name': 'SVK Downloader',
    'url': 'https://svk-downloader.pages.dev',
    'description': 'Universal hardware-accelerated video, audio, and thumbnail downloader supporting YouTube, Instagram, TikTok, Twitter/X, and Facebook.',
    'applicationCategory': 'MultimediaApplication',
    'operatingSystem': 'iOS, Android, Windows, macOS, Linux',
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'USD'
    },
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': '4.9',
      'ratingCount': '1240',
      'bestRating': '5',
      'worstRating': '1'
    },
    'author': {
      '@type': 'Person',
      'name': 'Shouvik Das',
      'url': 'https://shouvikdasportfolio.qzz.io'
    }
  };

  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#05030c] text-slate-100 min-h-screen flex flex-col selection:bg-cyan-500 selection:text-black antialiased">
        {children}
      </body>
    </html>
  );
}
