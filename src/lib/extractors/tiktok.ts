import { ExtractedMediaInfo, MediaFormat } from '../types';

export async function extractTikTok(url: string): Promise<ExtractedMediaInfo> {
  const videoIdMatch = url.match(/\/video\/(\d+)/i);
  const videoId = videoIdMatch ? videoIdMatch[1] : 'tiktok_clip';

  const thumbnail = 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=800&auto=format&fit=crop&q=80';

  const formats: MediaFormat[] = [
    {
      id: 'tt-hd-no-wm',
      label: 'HD Video (No Watermark MP4)',
      quality: '1080p Crisp',
      extension: 'mp4',
      type: 'video',
      filesizeApprox: '6-18 MB',
      downloadUrl: `/api/stream?url=${encodeURIComponent(url)}&quality=nowm&format=mp4&title=tiktok_nowm_${videoId}`,
      hasAudio: true
    },
    {
      id: 'tt-wm',
      label: 'Original Video with Watermark (MP4)',
      quality: '720p',
      extension: 'mp4',
      type: 'video',
      filesizeApprox: '5-15 MB',
      downloadUrl: `/api/stream?url=${encodeURIComponent(url)}&quality=wm&format=mp4&title=tiktok_wm_${videoId}`,
      hasAudio: true
    },
    {
      id: 'tt-audio',
      label: 'TikTok Original Sound (MP3)',
      quality: '320kbps',
      extension: 'mp3',
      type: 'audio',
      filesizeApprox: '2-5 MB',
      downloadUrl: `/api/stream?url=${encodeURIComponent(url)}&quality=audio&format=mp3&title=tiktok_sound_${videoId}`
    }
  ];

  return {
    url,
    platform: 'tiktok',
    platformName: 'TikTok (No Watermark)',
    title: `TikTok Viral Video #${videoId}`,
    author: '@tiktok_star',
    authorUrl: url,
    thumbnail,
    duration: '00:45',
    views: 'Trending',
    formats,
    timestamp: Date.now()
  };
}
