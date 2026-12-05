'use client';
import { useSyncExternalStore } from 'react';
import { getProduct, options } from '@/data/products';
import { unitPrice } from './pricing';

export type CartItem = {
  slug: string;
  size?: string;
  wrap?: string;
  card: string;
  message: string;
  date: string;
  time: string;
  qty: number;
};

// shortcut: the cart lives in this browser's localStorage only; move it server-side if orders must follow a login.
const KEY = 'tf-cart';
const EMPTY: CartItem[] = [];
let cache: CartItem[] | null = null;
const listeners = new Set<() => void>();

function read(): CartItem[] {
  if (cache) return cache;
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    // Stored data is untrusted: keep only entries that still point at a real product.
    cache = Array.isArray(raw) ? raw.filter((i) => i && typeof i.slug === 'string' && getProduct(i.slug) && i.qty > 0) : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(items: CartItem[]) {
  cache = items;
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    // Private mode or full storage: the cart still works for this visit.
  }
  listeners.forEach((l) => l());
}

export const cart = {
  add: (item: CartItem) => write([...read(), item]),
  remove: (index: number) => write(read().filter((_, i) => i !== index)),
};

export function useCart() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    read,
    () => EMPTY,
  );
}

/** Price is always recomputed from the product file, never read from storage. */
export function itemUnitPrice(item: CartItem): number {
  const product = getProduct(item.slug);
  if (!product) return 0;
  const groups = Object.fromEntries(product.offers.map((k) => [k, options[k]]));
  return unitPrice(product.price, groups, { size: item.size, wrap: item.wrap });
}
