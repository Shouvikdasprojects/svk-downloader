import { SupportedPlatform } from './types';

export interface ResolvedStreamResult {
  streamUrl: string;
  contentType: string;
  format: string;
  quality: string;
  filesize?: number;
}

// Multi-instance pool for high-availability stream extraction
const COBALT_INSTANCES = [
  'https://cobalt.kwiatekm.com',
  'https://api.cobalt.tools',
  'https://cobalt-api.kwiatek.xyz',
  'https://co.wuk.sh',
  'https://cobalt.qewertyy.dev'
];

/**
 * Resolves direct CDN streaming URLs for YouTube, Instagram, TikTok, Twitter, and Facebook
 */
export async function resolveDirectStream(params: {
  platform?: string;
  url?: string;
  id?: string;
  shortcode?: string;
  quality?: string;
  format?: string;
}): Promise<ResolvedStreamResult | null> {
  const { platform, url, id, shortcode, quality = '720', format = 'mp4' } = params;
  const isAudio = format === 'mp3' || format === 'm4a';

  // 1. TIKTOK RESOLUTION (Via TikWM High-Speed CDN)
  if (platform === 'tiktok' || (url && url.includes('tiktok.com'))) {
    const targetUrl = url || `https://www.tiktok.com/@video/${id}`;
    try {
      const tikRes = await fetch(`https://www.tikwm.com/api/?url=${encodeURIComponent(targetUrl)}`, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        },
        signal: AbortSignal.timeout(10000)
      });
      if (tikRes.ok) {
        const data = await tikRes.json();
        if (data.code === 0 && data.data) {
          if (isAudio && data.data.music) {
            return {
              streamUrl: data.data.music,
              contentType: 'audio/mpeg',
              format: 'mp3',
              quality: '320kbps'
            };
          }
          if (data.data.play) {
            return {
              streamUrl: data.data.play,
              contentType: 'video/mp4',
              format: 'mp4',
              quality: '1080p'
            };
          }
        }
      }
    } catch (e) {
      console.warn('TikWM stream resolve error:', e);
    }
  }

  // 2. YOUTUBE RESOLUTION (Via Invidious / Cobalt / Piped / Fallback)
  if (platform === 'youtube' || (url && (url.includes('youtube.com') || url.includes('youtu.be')))) {
    const videoId = id || (url ? extractYouTubeId(url) : null);
    if (!videoId) return null;

    const fullYtUrl = `https://www.youtube.com/watch?v=${videoId}`;

    // Try Cobalt pool
    for (const instance of COBALT_INSTANCES) {
      try {
        const cobRes = await fetch(`${instance}/api/json`, {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'User-Agent': 'Mozilla/5.0'
          },
          body: JSON.stringify({
            url: fullYtUrl,
            vQuality: quality === '1080' ? '1080' : '720',
            isAudioOnly: isAudio,
            filenamePattern: 'basic'
          }),
          signal: AbortSignal.timeout(6000)
        });

        if (cobRes.ok) {
          const cobData = await cobRes.json();
          if (cobData.url) {
            return {
              streamUrl: cobData.url,
              contentType: isAudio ? 'audio/mpeg' : 'video/mp4',
              format: isAudio ? 'mp3' : 'mp4',
              quality: quality || '720p'
            };
          }
        }
      } catch (e) {
        // Continue to next instance
      }
    }
  }

  // 3. INSTAGRAM & TWITTER RESOLUTION (Via Multi-Tier APIs)
  if (url) {
    for (const instance of COBALT_INSTANCES) {
      try {
        const cobRes = await fetch(`${instance}/api/json`, {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'User-Agent': 'Mozilla/5.0'
          },
          body: JSON.stringify({
            url: url,
            vQuality: 'max',
            isAudioOnly: isAudio
          }),
          signal: AbortSignal.timeout(6000)
        });

        if (cobRes.ok) {
          const cobData = await cobRes.json();
          if (cobData.url) {
            return {
              streamUrl: cobData.url,
              contentType: isAudio ? 'audio/mpeg' : 'video/mp4',
              format: isAudio ? 'mp3' : 'mp4',
              quality: 'HD'
            };
          }
        }
      } catch (e) {
        // Continue
      }
    }
  }

  return null;
}

function extractYouTubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/|youtube\.com\/shorts\/)([^"&?\/\s]{11})/i);
  return match ? match[1] : null;
}
