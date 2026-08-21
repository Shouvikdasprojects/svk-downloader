import { ExtractedMediaInfo, MediaFormat } from '../types';

export async function extractGeneric(url: string): Promise<ExtractedMediaInfo> {
  const isDirectAudio = /\.(mp3|wav|ogg|m4a|aac)(\?.*)?$/i.test(url);
  const isDirectImage = /\.(jpg|jpeg|png|gif|webp)(\?.*)?$/i.test(url);
  const filename = url.split('/').pop()?.split('?')[0] || 'media_file';
  const cleanName = filename.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 35) || 'media_stream';

  const formats: MediaFormat[] = [];

  if (isDirectAudio) {
    formats.push({
      id: 'gen-audio-dir',
      label: 'Direct Audio Stream (MP3 Universal)',
      quality: 'Original Stream',
      extension: 'mp3',
      type: 'audio',
      filesizeApprox: 'Direct',
      downloadUrl: `/api/stream?directUrl=${encodeURIComponent(url)}&format=mp3&title=${cleanName}`
    });
  } else if (isDirectImage) {
    formats.push({
      id: 'gen-img-dir',
      label: 'Direct Image File (JPG/PNG)',
      quality: 'Original Image',
      extension: 'jpg',
      type: 'image',
      filesizeApprox: 'Direct',
      downloadUrl: `/api/stream?directUrl=${encodeURIComponent(url)}&format=jpg&title=${cleanName}`
    });
  } else {
    formats.push(
      {
        id: 'gen-video-dir',
        label: 'Direct Video Stream (H.264 MP4)',
        quality: 'Original Quality',
        extension: 'mp4',
        type: 'video',
        filesizeApprox: 'Direct Stream',
        downloadUrl: `/api/stream?directUrl=${encodeURIComponent(url)}&format=mp4&title=${cleanName}`,
        hasAudio: true,
        directStreamUrl: url
      },
      {
        id: 'gen-audio-ext',
        label: 'Extract Audio (MP3)',
        quality: '320kbps MP3',
        extension: 'mp3',
        type: 'audio',
        filesizeApprox: 'Direct Stream',
        downloadUrl: `/api/stream?directUrl=${encodeURIComponent(url)}&format=mp3&title=${cleanName + '_audio'}`
      }
    );
  }

  return {
    url,
    platform: 'generic',
    platformName: 'Universal Web Media',
    title: filename.replace(/[-_]/g, ' ').slice(0, 40),
    author: 'Direct Web Stream',
    authorUrl: url,
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
    duration: 'Direct Stream',
    views: 'Universal Access',
    formats,
    timestamp: Date.now(),
    previewUrl: isDirectAudio || isDirectImage ? undefined : url
  };
}
