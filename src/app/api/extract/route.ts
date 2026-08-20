import { NextRequest, NextResponse } from 'next/server';
import { detectPlatform } from '@/lib/detector';
import { extractYouTube } from '@/lib/extractors/youtube';
import { extractInstagram } from '@/lib/extractors/instagram';
import { extractTikTok } from '@/lib/extractors/tiktok';
import { extractTwitter } from '@/lib/extractors/twitter';
import { extractGeneric } from '@/lib/extractors/generic';
import { ExtractedMediaInfo } from '@/lib/types';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { url } = body;

    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: 'Please provide a valid media URL.' }, { status: 400 });
    }

    const { platform } = detectPlatform(url);

    let info: ExtractedMediaInfo;

    switch (platform) {
      case 'youtube':
        info = await extractYouTube(url);
        break;
      case 'instagram':
        info = await extractInstagram(url);
        break;
      case 'tiktok':
        info = await extractTikTok(url);
        break;
      case 'twitter':
        info = await extractTwitter(url);
        break;
      default:
        info = await extractGeneric(url);
        break;
    }

    return NextResponse.json({ success: true, data: info });
  } catch (error: any) {
    console.error('Extraction Error:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to extract media details. Please verify the URL and try again.' },
      { status: 500 }
    );
  }
}
