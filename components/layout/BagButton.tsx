'use client';

import { useCart } from '@/features/cart/cart-provider';
import { pad } from '@/lib/utils';

export function BagButton({ className }: { className?: string }) {
  const { cart, open } = useCart();
  const count = cart?.totalQuantity ?? 0;
  return (
    <button type="button" className={className} onClick={open} aria-label={`Open bag, ${count} items`}>
      Bag ({pad(count)})
    </button>
  );
}
