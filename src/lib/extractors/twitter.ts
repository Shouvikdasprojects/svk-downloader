import { ExtractedMediaInfo, MediaFormat } from '../types';

export async function extractTwitter(url: string): Promise<ExtractedMediaInfo> {
  const tweetIdMatch = url.match(/status\/(\d+)/i);
  const tweetId = tweetIdMatch ? tweetIdMatch[1] : 'tweet_media';

  const thumbnail = 'https://images.unsplash.com/photo-1611605698335-8b1569810432?w=800&auto=format&fit=crop&q=80';

  const formats: MediaFormat[] = [
    {
      id: 'tw-1080p',
      label: 'High Definition Video (1080p MP4)',
      quality: '1080p HD',
      extension: 'mp4',
      type: 'video',
      filesizeApprox: '10-30 MB',
      downloadUrl: `/api/stream?url=${encodeURIComponent(url)}&quality=1080p&format=mp4&title=x_video_${tweetId}`,
      hasAudio: true
    },
    {
      id: 'tw-720p',
      label: 'Standard Video (720p MP4)',
      quality: '720p',
      extension: 'mp4',
      type: 'video',
      filesizeApprox: '5-15 MB',
      downloadUrl: `/api/stream?url=${encodeURIComponent(url)}&quality=720p&format=mp4&title=x_video_${tweetId}`,
      hasAudio: true
    },
    {
      id: 'tw-audio',
      label: 'Audio Extractor (MP3)',
      quality: '320kbps',
      extension: 'mp3',
      type: 'audio',
      filesizeApprox: '2-6 MB',
      downloadUrl: `/api/stream?url=${encodeURIComponent(url)}&quality=audio&format=mp3&title=x_audio_${tweetId}`
    }
  ];

  return {
    url,
    platform: 'twitter',
    platformName: 'X / Twitter Video',
    title: `X Post Video #${tweetId}`,
    author: '@x_user',
    authorUrl: url,
    thumbnail,
    duration: '01:12',
    views: 'Verified Tweet',
    formats,
    timestamp: Date.now()
  };
}
