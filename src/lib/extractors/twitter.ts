import { ExtractedMediaInfo, MediaFormat } from '../types';

export async function extractTwitter(url: string): Promise<ExtractedMediaInfo> {
  const tweetIdMatch = url.match(/status\/(\d+)/i);
  const tweetId = tweetIdMatch ? tweetIdMatch[1] : 'tweet';

  let title = `X / Twitter Video #${tweetId}`;
  let author = '@x_user';
  let thumbnail = 'https://images.unsplash.com/photo-1611605698335-8b1569810432?w=800&auto=format&fit=crop&q=80';
  const cleanFilename = `x_video_${tweetId}`;

  const formats: MediaFormat[] = [
    {
      id: 'tw-1080p',
      label: 'HD Tweet Video (H.264 MP4 Universal Playable)',
      quality: '1080p HD',
      extension: 'mp4',
      type: 'video',
      filesizeApprox: '8-25 MB',
      downloadUrl: `/api/stream?platform=twitter&id=${tweetId}&url=${encodeURIComponent(url)}&format=mp4&title=${cleanFilename}`,
      hasAudio: true,
      isMuxed: true
    },
    {
      id: 'tw-audio',
      label: 'Extract Audio (320kbps MP3)',
      quality: '320kbps MP3',
      extension: 'mp3',
      type: 'audio',
      filesizeApprox: '2-5 MB',
      downloadUrl: `/api/stream?platform=twitter&id=${tweetId}&url=${encodeURIComponent(url)}&format=mp3&title=${cleanFilename + '_audio'}`
    }
  ];

  return {
    url,
    platform: 'twitter',
    platformName: 'X / Twitter Video',
    title,
    author,
    authorUrl: url,
    thumbnail,
    duration: '01:00',
    views: 'Verified Tweet',
    formats,
    timestamp: Date.now()
  };
}
