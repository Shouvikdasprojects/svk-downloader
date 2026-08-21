import { ExtractedMediaInfo } from './types';
import { detectPlatform } from './detector';
import { extractYouTube } from './extractors/youtube';
import { extractInstagram } from './extractors/instagram';
import { extractTikTok } from './extractors/tiktok';
import { extractTwitter } from './extractors/twitter';
import { extractGeneric } from './extractors/generic';

export async function resolveMediaUrl(rawUrl: string): Promise<ExtractedMediaInfo> {
  const cleanUrl = rawUrl.trim();
  const { platform } = detectPlatform(cleanUrl);

  switch (platform) {
    case 'youtube':
      return await extractYouTube(cleanUrl);
    case 'instagram':
      return await extractInstagram(cleanUrl);
    case 'tiktok':
      return await extractTikTok(cleanUrl);
    case 'twitter':
      return await extractTwitter(cleanUrl);
    default:
      return await extractGeneric(cleanUrl);
  }
}
