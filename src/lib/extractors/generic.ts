import { ExtractedMediaInfo, MediaFormat } from '../types';

export async function extractGeneric(url: string): Promise<ExtractedMediaInfo> {
  const isDirectVideo = /\.(mp4|webm|mkv|mov|m4v)(\?.*)?$/i.test(url);
  const isDirectAudio = /\.(mp3|wav|ogg|m4a|aac)(\?.*)?$/i.test(url);
  const isDirectImage = /\.(jpg|jpeg|png|gif|webp)(\?.*)?$/i.test(url);

  const filename = url.split('/').pop()?.split('?')[0] || 'media_file';

  const formats: MediaFormat[] = [];

  if (isDirectAudio) {
    formats.push({
      id: 'gen-audio',
      label: 'Direct Audio Stream (MP3)',
      quality: 'Original Stream',
      extension: 'mp3',
      type: 'audio',
      filesizeApprox: 'Direct',
      downloadUrl: `/api/stream?url=${encodeURIComponent(url)}&format=mp3&title=${encodeURIComponent(filename)}`
    });
  } else if (isDirectImage) {
    formats.push({
      id: 'gen-image',
      label: 'Original Image (HD)',
      quality: 'Original Stream',
      extension: 'jpg',
      type: 'image',
      filesizeApprox: 'Direct',
      downloadUrl: `/api/stream?url=${encodeURIComponent(url)}&format=jpg&title=${encodeURIComponent(filename)}`
    });
  } else {
    formats.push(
      {
        id: 'gen-video-hd',
        label: 'Direct Video Stream (MP4)',
        quality: 'Original HD',
        extension: 'mp4',
        type: 'video',
        filesizeApprox: 'Auto',
        downloadUrl: `/api/stream?url=${encodeURIComponent(url)}&quality=hd&format=mp4&title=${encodeURIComponent(filename)}`,
        hasAudio: true
      },
      {
        id: 'gen-audio-ext',
        label: 'Extract Audio (MP3)',
        quality: '320kbps',
        extension: 'mp3',
        type: 'audio',
        filesizeApprox: 'Direct',
        downloadUrl: `/api/stream?url=${encodeURIComponent(url)}&quality=audio&format=mp3&title=${encodeURIComponent(filename)}`
      }
    );
  }

  return {
    url,
    platform: 'generic',
    platformName: 'Universal Web Media',
    title: filename.replace(/[-_]/g, ' ').slice(0, 40),
    author: 'Web Media Source',
    authorUrl: url,
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
    duration: 'Auto',
    views: 'Universal Stream',
    formats,
    timestamp: Date.now()
  };
}
