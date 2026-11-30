import { NextResponse } from 'next/server';
import { MERCH_LINKS } from '@/lib/merch';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const target = MERCH_LINKS.get(slug.toLowerCase());

  if (!target) {
    return NextResponse.json(
      { error: 'Odkaz nebyl nalezen.' },
      { status: 404 },
    );
  }

  return NextResponse.redirect(target, 307);
}
