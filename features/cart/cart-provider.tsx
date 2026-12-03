'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, useTransition, type ReactNode } from 'react';
import type { Cart } from '@/types/commerce';
import { addToCartAction, getCartAction, removeCartLineAction, updateCartLineAction, type CartResult } from './actions';

interface CartContextValue {
  cart: Cart | null;
  isOpen: boolean;
  isPending: boolean;
  error: string | null;
  open: () => void;
  close: () => void;
  addItem: (variantId: string) => void;
  updateLine: (lineId: string, quantity: number) => void;
  removeLine: (lineId: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isOpen, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    let active = true;
    void getCartAction().then((r) => { if (active && r.ok) setCart(r.cart); });
    return () => { active = false; };
  }, []);

  const run = useCallback((action: () => Promise<CartResult>, openAfter = false) => {
    startTransition(async () => {
      const result = await action();
      if (result.ok) { setCart(result.cart); setError(null); if (openAfter) setOpen(true); }
      else { setError(result.message); if (openAfter) setOpen(true); }
    });
  }, []);

  const value = useMemo<CartContextValue>(() => ({
    cart, isOpen, isPending, error,
    open: () => setOpen(true),
    close: () => setOpen(false),
    addItem: (variantId) => run(() => addToCartAction(variantId), true),
    updateLine: (id, q) => run(() => updateCartLineAction(id, q)),
    removeLine: (id) => run(() => removeCartLineAction(id)),
  }), [cart, isOpen, isPending, error, run]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
