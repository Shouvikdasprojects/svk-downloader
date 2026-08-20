import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const mediaUrl = searchParams.get('url');
    const format = (searchParams.get('format') || 'mp4').toLowerCase();
    const quality = searchParams.get('quality') || '720';
    const rawTitle = searchParams.get('title') || 'svk_download';

    if (!mediaUrl) {
      return new NextResponse('Error: Missing media URL', { status: 400 });
    }

    const cleanTitle = rawTitle.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 45);
    const filename = `${cleanTitle}.${format}`;

    // Standard MIME-types for 100% device & OS compatibility (iOS, Android, Mac, Windows)
    let contentType = 'video/mp4';
    if (format === 'mp3') contentType = 'audio/mpeg';
    else if (format === 'm4a') contentType = 'audio/mp4';
    else if (format === 'jpg' || format === 'jpeg') contentType = 'image/jpeg';
    else if (format === 'png') contentType = 'image/png';
    else if (format === 'webm') contentType = 'video/webm';

    // If mediaUrl is a direct image/file or external URL
    if (mediaUrl.startsWith('http://') || mediaUrl.startsWith('https://')) {
      // 1. Direct Image/Thumbnail handling
      if (format === 'jpg' || format === 'jpeg' || format === 'png') {
        const imgRes = await fetch(mediaUrl);
        if (imgRes.ok) {
          return new NextResponse(imgRes.body, {
            status: 200,
            headers: {
              'Content-Type': contentType,
              'Content-Disposition': `attachment; filename="${filename}"`,
              'Cache-Control': 'public, max-age=86400',
              'Access-Control-Allow-Origin': '*'
            }
          });
        }
      }

      // 2. Direct streaming / Fallback redirection for full videos
      return NextResponse.redirect(mediaUrl);
    }

    return new NextResponse('Invalid media stream URL', { status: 400 });
  } catch (error: any) {
    console.error('Streaming proxy error:', error);
    return new NextResponse('Stream processing error', { status: 500 });
  }
}
