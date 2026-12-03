'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { ProductVisual } from '@/components/ui/ProductVisual';
import { formatMoney } from '@/lib/utils';
import { useCart } from './cart-provider';

export function CartDrawer() {
  const { cart, isOpen, isPending, error, close, updateLine, removeLine } = useCart();
  const lines = cart?.lines ?? [];

  return (
    <Drawer open={isOpen} onClose={close} label="Shopping bag">
      <div className="flex h-full flex-col" aria-busy={isPending}>
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="label">Bag ({cart?.totalQuantity ?? 0})</h2>
          <button type="button" onClick={close} className="label min-h-11 min-w-11 text-right">Close</button>
        </div>

        <div className="flex-1 overflow-y-auto px-6" data-lenis-prevent>
          {error && <p role="alert" className="label border-b border-line py-4">{error}</p>}
          {lines.length === 0 ? (
            <p className="py-10 text-muted">Your bag is empty.</p>
          ) : (
            <ul>
              {lines.map((line) => (
                <li key={line.id} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line py-5">
                  <Link href={`/products/${line.product.handle}`} onClick={close} className="relative block aspect-[4/5] overflow-hidden">
                    <ProductVisual image={line.product.featuredImage} productType={line.product.productType} title={line.product.title} sizes="88px" />
                  </Link>
                  <div className="flex flex-col justify-between">
                    <div className="flex justify-between gap-3">
                      <div>
                        <p>{line.product.title}</p>
                        <p className="label text-muted">Size {line.variantTitle}</p>
                      </div>
                      <p className="label">{formatMoney(line.total.amount, line.total.currencyCode)}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="label flex items-center">
                        <button type="button" aria-label={`Decrease quantity of ${line.product.title}`} className="min-h-11 min-w-11" disabled={isPending} onClick={() => updateLine(line.id, line.quantity - 1)}>−</button>
                        <span aria-live="polite">{line.quantity}</span>
                        <button type="button" aria-label={`Increase quantity of ${line.product.title}`} className="min-h-11 min-w-11" disabled={isPending || line.quantity >= 10} onClick={() => updateLine(line.id, line.quantity + 1)}>+</button>
                      </div>
                      <button type="button" className="label min-h-11 underline underline-offset-4" disabled={isPending} onClick={() => removeLine(line.id)}>Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-line px-6 py-6">
          <div className="label mb-5 flex justify-between"><span>Subtotal</span><span>{cart ? formatMoney(cart.subtotal.amount, cart.subtotal.currencyCode) : '—'}</span></div>
          {cart?.checkoutUrl ? (
            <Button href={cart.checkoutUrl} variant="solid" className="w-full">Checkout</Button>
          ) : (
            <>
              <Button variant="solid" className="w-full" disabled>Checkout</Button>
              {lines.length > 0 && <p className="label mt-3 text-muted">Checkout activates when Shopify is connected.</p>}
            </>
          )}
        </div>
      </div>
    </Drawer>
  );
}
