import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const directUrl = searchParams.get('directUrl');
    const mediaUrl = searchParams.get('url');
    const platform = searchParams.get('platform');
    const videoId = searchParams.get('id');
    const shortcode = searchParams.get('shortcode');
    const format = (searchParams.get('format') || 'mp4').toLowerCase();
    const quality = searchParams.get('quality') || '720';
    const rawTitle = searchParams.get('title') || 'svk_media';

    const cleanTitle = rawTitle.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 45) || 'download';
    const filename = `${cleanTitle}.${format}`;

    // Standard MIME types for iOS, Android, Mac, Windows
    let contentType = 'video/mp4';
    if (format === 'mp3') contentType = 'audio/mpeg';
    else if (format === 'm4a') contentType = 'audio/mp4';
    else if (format === 'jpg' || format === 'jpeg') contentType = 'image/jpeg';
    else if (format === 'png') contentType = 'image/png';
    else if (format === 'webm') contentType = 'video/webm';

    // 1. If direct CDN stream URL is provided (e.g. TikTok, direct MP4/MP3, Image)
    if (directUrl && (directUrl.startsWith('http://') || directUrl.startsWith('https://'))) {
      try {
        const upstream = await fetch(directUrl, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': '*/*',
            'Accept-Encoding': 'identity'
          },
          signal: AbortSignal.timeout(25000)
        });

        if (!upstream.ok) {
          return NextResponse.json({
            error: `Upstream media server returned status ${upstream.status}`,
            directUrl
          }, { status: 502 });
        }

        const headers = new Headers();
        headers.set('Content-Type', contentType);
        headers.set('Content-Disposition', `attachment; filename="${filename}"`);
        headers.set('Accept-Ranges', 'bytes');
        headers.set('Cache-Control', 'public, max-age=86400');

        const contentLength = upstream.headers.get('content-length');
        if (contentLength) {
          headers.set('Content-Length', contentLength);
        }

        return new NextResponse(upstream.body, {
          status: 200,
          headers
        });
      } catch (err: any) {
        console.error('Direct stream fetch error:', err);
        return NextResponse.json({ error: 'Failed to stream media: ' + (err?.message || 'Timeout') }, { status: 504 });
      }
    }

    // 2. TikTok resolution & streaming
    if (platform === 'tiktok' || (mediaUrl && mediaUrl.includes('tiktok.com'))) {
      const targetUrl = mediaUrl || '';
      try {
        const tikRes = await fetch(`https://www.tikwm.com/api/?url=${encodeURIComponent(targetUrl)}`, {
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' },
          signal: AbortSignal.timeout(10000)
        });
        if (tikRes.ok) {
          const tikData = await tikRes.json();
          if (tikData.code === 0 && tikData.data) {
            const streamTarget = format === 'mp3' ? tikData.data.music : tikData.data.play;
            if (streamTarget) {
              const streamRes = await fetch(streamTarget, {
                headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' },
                signal: AbortSignal.timeout(25000)
              });
              if (streamRes.ok) {
                const headers = new Headers();
                headers.set('Content-Type', contentType);
                headers.set('Content-Disposition', `attachment; filename="${filename}"`);
                headers.set('Accept-Ranges', 'bytes');
                const len = streamRes.headers.get('content-length');
                if (len) headers.set('Content-Length', len);

                return new NextResponse(streamRes.body, { status: 200, headers });
              }
            }
          }
        }
      } catch (e: any) {
        console.error('TikTok stream pipeline error:', e);
      }
    }

    // 3. Fallback: If mediaUrl is a direct media file
    if (mediaUrl && (mediaUrl.endsWith('.mp4') || mediaUrl.endsWith('.mp3') || mediaUrl.endsWith('.jpg') || mediaUrl.endsWith('.png'))) {
      const directStream = await fetch(mediaUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0' },
        signal: AbortSignal.timeout(20000)
      });
      if (directStream.ok) {
        const headers = new Headers();
        headers.set('Content-Type', contentType);
        headers.set('Content-Disposition', `attachment; filename="${filename}"`);
        headers.set('Accept-Ranges', 'bytes');
        const len = directStream.headers.get('content-length');
        if (len) headers.set('Content-Length', len);

        return new NextResponse(directStream.body, { status: 200, headers });
      }
    }

    return NextResponse.json({
      error: 'Media stream could not be piped directly. Please ensure the link is public and accessible.',
      platform: platform || 'unknown'
    }, { status: 400 });

  } catch (error: any) {
    console.error('Stream handler error:', error);
    return NextResponse.json({ error: error?.message || 'Serverless streaming error' }, { status: 500 });
  }
}
