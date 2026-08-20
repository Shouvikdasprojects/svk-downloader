import { ExtractedMediaInfo, MediaFormat } from '../types';

export async function extractInstagram(url: string): Promise<ExtractedMediaInfo> {
  const shortcodeMatch = url.match(/(?:p|reel|tv)\/([A-Za-z0-9_-]+)/i);
  const shortcode = shortcodeMatch ? shortcodeMatch[1] : 'reel_media';

  const thumbnail = 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&auto=format&fit=crop&q=80';

  const formats: MediaFormat[] = [
    {
      id: 'ig-reel-hd',
      label: 'Full HD Reel Video (MP4)',
      quality: '1080p Original',
      extension: 'mp4',
      type: 'video',
      filesizeApprox: '8-25 MB',
      downloadUrl: `/api/stream?url=${encodeURIComponent(url)}&quality=original&format=mp4&title=instagram_reel_${shortcode}`,
      hasAudio: true
    },
    {
      id: 'ig-audio',
      label: 'Trending Reel Audio (MP3)',
      quality: '320kbps',
      extension: 'mp3',
      type: 'audio',
      filesizeApprox: '3-8 MB',
      downloadUrl: `/api/stream?url=${encodeURIComponent(url)}&quality=audio&format=mp3&title=instagram_audio_${shortcode}`
    },
    {
      id: 'ig-cover',
      label: 'HD Reel Cover Photo (JPG)',
      quality: '1080x1920',
      extension: 'jpg',
      type: 'image',
      filesizeApprox: '400 KB',
      downloadUrl: `/api/stream?url=${encodeURIComponent(thumbnail)}&format=jpg&title=instagram_cover_${shortcode}`
    }
  ];

  return {
    url,
    platform: 'instagram',
    platformName: 'Instagram Reel / Post',
    title: `Instagram Reel @${shortcode}`,
    author: '@instagram_creator',
    authorUrl: url,
    thumbnail,
    duration: '00:30',
    views: 'Viral Reel',
    formats,
    timestamp: Date.now()
  };
}
