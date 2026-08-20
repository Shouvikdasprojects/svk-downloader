import { SupportedPlatform } from './types';

export function detectPlatform(url: string): { platform: SupportedPlatform; name: string; iconColor: string } {
  if (!url || typeof url !== 'string') {
    return { platform: 'generic', name: 'Direct Media Link', iconColor: '#00f0ff' };
  }

  const clean = url.trim().toLowerCase();

  if (clean.includes('youtube.com') || clean.includes('youtu.be')) {
    return { platform: 'youtube', name: 'YouTube / Shorts', iconColor: '#ff0000' };
  }

  if (clean.includes('instagram.com') || clean.includes('instagr.am')) {
    return { platform: 'instagram', name: 'Instagram Reel / Post', iconColor: '#e1306c' };
  }

  if (clean.includes('tiktok.com')) {
    return { platform: 'tiktok', name: 'TikTok (No Watermark)', iconColor: '#00f2fe' };
  }

  if (clean.includes('twitter.com') || clean.includes('x.com')) {
    return { platform: 'twitter', name: 'X / Twitter Video', iconColor: '#1da1f2' };
  }

  if (clean.includes('facebook.com') || clean.includes('fb.watch') || clean.includes('fb.com')) {
    return { platform: 'facebook', name: 'Facebook Watch / Reel', iconColor: '#1877f2' };
  }

  return { platform: 'generic', name: 'Universal Web Media', iconColor: '#00f0ff' };
}
