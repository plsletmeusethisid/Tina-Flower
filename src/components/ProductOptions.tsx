'use client';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { copy } from '@/content/copy';
import { options, type OptionKey, type Product } from '@/data/products';
import { site } from '@/data/site';
import { cart, itemUnitPrice, type CartItem } from '@/lib/cart';
import { href, type Locale } from '@/lib/i18n';
import { earliestDelivery, formatPrice } from '@/lib/pricing';

export function ProductOptions({ product, locale }: { product: Product; locale: Locale }) {
  const t = copy[locale].product;
  const [item, setItem] = useState<CartItem>({
    slug: product.slug,
    size: product.offers.includes('size') ? options.size[0].id : undefined,
    wrap: product.offers.includes('wrap') ? options.wrap[0].id : undefined,
    card: 'none',
    message: '',
    date: '',
    time: site.deliveryWindows[0],
    qty: 1,
  });
  const [added, setAdded] = useState(false);
  const set = (patch: Partial<CartItem>) => {
    setItem((i) => ({ ...i, ...patch }));
    setAdded(false);
  };
  const groups: OptionKey[] = [...product.offers, 'card'];

  function submit(e: FormEvent) {
    e.preventDefault();
    cart.add(item.card === 'none' ? { ...item, message: '' } : item);
    setAdded(true);
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-7">
      {groups.map((key) => (
        <fieldset key={key}>
          <legend className="eyebrow mb-3">{t[key]}</legend>
          <div className="flex flex-wrap gap-2">
            {options[key].map((o) => (
              <label key={o.id}>
                <input type="radio" name={key} value={o.id} checked={item[key] === o.id} onChange={() => set({ [key]: o.id })} className="sr-only" />
                <span className="chip inline-block">
                  {o.label[locale]}
                  {o.add > 0 && <span className="ml-2 tabular-nums text-gold">+{formatPrice(o.add, locale, site.currency)}</span>}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      {item.card !== 'none' && (
        <label className="flex flex-col gap-2">
          <span className="eyebrow">{t.message}</span>
          <textarea id="message" required maxLength={100} rows={3} value={item.message} onChange={(e) => set({ message: e.target.value })} className="field" />
          <span className="text-xs text-stone">
            {t.messageHint} · <span className="tabular-nums">{item.message.length}/100</span>
          </span>
        </label>
      )}

      <div className="grid gap-4 sm:grid-cols-[1fr_1fr_6rem]">
        <label className="flex flex-col gap-2">
          <span className="eyebrow">{t.date}</span>
          {/* suppressHydrationWarning: the earliest date depends on the visitor's clock. */}
          <input id="date" type="date" required min={earliestDelivery(new Date())} suppressHydrationWarning value={item.date} onChange={(e) => set({ date: e.target.value })} className="field" />
        </label>
        <label className="flex flex-col gap-2">
          <span className="eyebrow">{t.time}</span>
          <select id="time" value={item.time} onChange={(e) => set({ time: e.target.value })} className="field">
            {site.deliveryWindows.map((w) => (
              <option key={w}>{w}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2">
          <span className="eyebrow">{t.qty}</span>
          <input id="qty" type="number" required min={1} max={20} value={item.qty} onChange={(e) => set({ qty: Math.min(20, Math.max(1, Math.floor(Number(e.target.value)) || 1)) })} className="field tabular-nums" />
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-smoke pt-6">
        <p className="font-display text-3xl tabular-nums text-gold-pale">{formatPrice(itemUnitPrice(item) * item.qty, locale, site.currency)}</p>
        <button type="submit" className="btn">
          {t.add}
        </button>
      </div>
      <p role="status" className="min-h-6 text-sm text-gold">
        {added && (
          <>
            {t.added} ·{' '}
            <Link href={href(locale, '/cart')} className="underline underline-offset-4">
              {t.viewCart}
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
