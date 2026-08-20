export type SupportedPlatform = 'youtube' | 'instagram' | 'tiktok' | 'twitter' | 'facebook' | 'generic';

export interface MediaFormat {
  id: string;
  label: string;
  quality: string; // e.g. "1080p", "720p", "320kbps", "HD"
  extension: 'mp4' | 'mp3' | 'm4a' | 'jpg' | 'png' | 'webm';
  type: 'video' | 'audio' | 'image';
  filesizeApprox?: string;
  downloadUrl: string;
  hasAudio?: boolean;
}

export interface ExtractedMediaInfo {
  url: string;
  platform: SupportedPlatform;
  platformName: string;
  title: string;
  author: string;
  authorUrl?: string;
  authorAvatar?: string;
  thumbnail: string;
  duration?: string; // e.g. "03:45"
  views?: string;
  formats: MediaFormat[];
  timestamp: number;
}

export interface DownloadHistoryItem {
  id: string;
  url: string;
  title: string;
  thumbnail: string;
  platform: SupportedPlatform;
  formatSelected: string;
  downloadDate: string;
}
