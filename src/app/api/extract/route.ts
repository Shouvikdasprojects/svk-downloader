import { NextRequest, NextResponse } from 'next/server';
import { resolveMediaUrl } from '@/lib/mediaResolver';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { url } = body;

    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: 'Please enter or paste a valid video or audio URL.' }, { status: 400 });
    }

    const mediaInfo = await resolveMediaUrl(url);

    return NextResponse.json({ success: true, data: mediaInfo });
  } catch (error: any) {
    console.error('Extraction Error:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to extract media. Please check the URL and try again.' },
      { status: 500 }
    );
  }
}
