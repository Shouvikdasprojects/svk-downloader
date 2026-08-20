import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const mediaUrl = searchParams.get('url');
    const format = searchParams.get('format') || 'mp4';
    const rawTitle = searchParams.get('title') || 'svk_download';

    if (!mediaUrl) {
      return new NextResponse('Missing media URL parameter', { status: 400 });
    }

    const cleanTitle = rawTitle.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 50);
    const filename = `${cleanTitle}.${format}`;

    // If mediaUrl is a direct file or external asset, fetch and stream it
    if (mediaUrl.startsWith('http://') || mediaUrl.startsWith('https://')) {
      const upstream = await fetch(mediaUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        }
      });

      if (!upstream.ok) {
        // Fallback: Redirect user directly if proxy stream fails
        return NextResponse.redirect(mediaUrl);
      }

      const contentType = format === 'mp3' 
        ? 'audio/mpeg' 
        : format === 'jpg' 
          ? 'image/jpeg' 
          : 'video/mp4';

      const responseHeaders = new Headers({
        'Content-Type': contentType,
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'public, max-age=3600',
        'Access-Control-Allow-Origin': '*'
      });

      return new NextResponse(upstream.body, {
        status: 200,
        headers: responseHeaders
      });
    }

    return new NextResponse('Invalid media URL', { status: 400 });
  } catch (error: any) {
    console.error('Streaming error:', error);
    return new NextResponse('Stream processing error', { status: 500 });
  }
}
