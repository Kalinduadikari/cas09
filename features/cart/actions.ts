'use server';

import { cookies } from 'next/headers';
import { CART_COOKIE } from '@/constants/storage';
import { commerce } from '@/lib/shopify';
import type { Cart } from '@/types/commerce';

export type CartResult = { ok: true; cart: Cart | null } | { ok: false; message: string };

const cookieOptions = { httpOnly: true, sameSite: 'lax' as const, secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60 * 60 * 24 * 30 };
const validId = (v: unknown): v is string => typeof v === 'string' && v.length > 0 && v.length < 300;
const validQty = (n: unknown): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= 10;
const fail = (e: unknown): CartResult => ({ ok: false, message: e instanceof Error ? e.message : 'Something went wrong.' });

export async function getCartAction(): Promise<CartResult> {
  try {
    const id = (await cookies()).get(CART_COOKIE)?.value;
    return { ok: true, cart: id ? await commerce().getCart(id) : null };
  } catch (e) { return fail(e); }
}

export async function addToCartAction(variantId: string, quantity = 1): Promise<CartResult> {
  if (!validId(variantId) || !validQty(quantity) || quantity < 1) return { ok: false, message: 'Invalid item.' };
  try {
    const jar = await cookies();
    const id = jar.get(CART_COOKIE)?.value;
    const existing = id ? await commerce().getCart(id) : null;
    const cart = existing ? await commerce().addLine(existing.id, variantId, quantity) : await commerce().createCart(variantId, quantity);
    jar.set(CART_COOKIE, cart.id, cookieOptions);
    return { ok: true, cart };
  } catch (e) { return fail(e); }
}

export async function updateCartLineAction(lineId: string, quantity: number): Promise<CartResult> {
  if (!validId(lineId) || !validQty(quantity)) return { ok: false, message: 'Invalid item.' };
  try {
    const id = (await cookies()).get(CART_COOKIE)?.value;
    if (!id) return { ok: true, cart: null };
    return { ok: true, cart: await commerce().updateLine(id, lineId, quantity) };
  } catch (e) { return fail(e); }
}

export async function removeCartLineAction(lineId: string): Promise<CartResult> {
  if (!validId(lineId)) return { ok: false, message: 'Invalid item.' };
  try {
    const id = (await cookies()).get(CART_COOKIE)?.value;
    if (!id) return { ok: true, cart: null };
    return { ok: true, cart: await commerce().removeLine(id, lineId) };
  } catch (e) { return fail(e); }
}
