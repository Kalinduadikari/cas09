import { revalidateTag } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';

/** Shopify webhook target (products/update, collections/update) for on-demand revalidation. */
export async function POST(request: NextRequest) {
  const secret = process.env.SHOPIFY_REVALIDATION_SECRET;
  if (!secret || request.headers.get('x-revalidation-secret') !== secret) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  for (const tag of ['products', 'collections']) revalidateTag(tag, 'max');
  return NextResponse.json({ ok: true });
}
