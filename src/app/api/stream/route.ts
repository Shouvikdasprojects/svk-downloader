import { NextRequest, NextResponse } from 'next/server';
import { resolveDirectStream } from '@/lib/streamResolver';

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

    // Target CDN Stream URL
    let targetStreamUrl = directUrl;

    // If directUrl was not passed, resolve from platform/url
    if (!targetStreamUrl && (mediaUrl || videoId || platform)) {
      const resolved = await resolveDirectStream({
        platform: platform || undefined,
        url: mediaUrl || undefined,
        id: videoId || undefined,
        shortcode: shortcode || undefined,
        quality,
        format
      });

      if (resolved && resolved.streamUrl) {
        targetStreamUrl = resolved.streamUrl;
      }
    }

    // 1. If we have a verified direct CDN stream URL
    if (targetStreamUrl && (targetStreamUrl.startsWith('http://') || targetStreamUrl.startsWith('https://'))) {
      try {
        const upstream = await fetch(targetStreamUrl, {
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
            targetStreamUrl
          }, { status: 502 });
        }

        let contentType = 'video/mp4';
        if (format === 'mp3') contentType = 'audio/mpeg';
        else if (format === 'm4a') contentType = 'audio/mp4';
        else if (format === 'jpg' || format === 'jpeg') contentType = 'image/jpeg';
        else if (format === 'png') contentType = 'image/png';
        else if (format === 'webm') contentType = 'video/webm';

        // Check if upstream returned a specific content type
        const upstreamType = upstream.headers.get('content-type');
        if (upstreamType && !upstreamType.includes('text/html') && !upstreamType.includes('application/json')) {
          contentType = upstreamType;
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

    // 2. Direct Media File fallback (e.g. direct mp4/mp3 on web)
    if (mediaUrl && (mediaUrl.endsWith('.mp4') || mediaUrl.endsWith('.mp3') || mediaUrl.endsWith('.jpg') || mediaUrl.endsWith('.png'))) {
      const directStream = await fetch(mediaUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0' },
        signal: AbortSignal.timeout(20000)
      });
      if (directStream.ok) {
        let contentType = 'video/mp4';
        if (format === 'mp3') contentType = 'audio/mpeg';
        else if (format === 'jpg') contentType = 'image/jpeg';

        const headers = new Headers();
        headers.set('Content-Type', contentType);
        headers.set('Content-Disposition', `attachment; filename="${filename}"`);
        headers.set('Accept-Ranges', 'bytes');
        const len = directStream.headers.get('content-length');
        if (len) headers.set('Content-Length', len);

        return new NextResponse(directStream.body, { status: 200, headers });
      }
    }

    // Return clear 404/502 JSON error (so client does NOT trigger a corrupt file download)
    return NextResponse.json({
      error: 'Direct media stream could not be reached from provider at this moment. Please verify the URL or try 720p / MP3 format.',
      platform: platform || 'unknown'
    }, { status: 404 });

  } catch (error: any) {
    console.error('Stream handler error:', error);
    return NextResponse.json({ error: error?.message || 'Serverless streaming error' }, { status: 500 });
  }
}
