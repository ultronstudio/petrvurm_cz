import { NextResponse } from 'next/server';
import { MERCH_SHOP_URL } from '@/lib/merch';

export function GET() {
  return NextResponse.redirect(MERCH_SHOP_URL, 307);
}
