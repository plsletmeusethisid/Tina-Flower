'use client';
import Image from 'next/image';
import Link from 'next/link';
import { copy } from '@/content/copy';
import { getProduct, options } from '@/data/products';
import { site } from '@/data/site';
import { cart, itemUnitPrice, useCart } from '@/lib/cart';
import { href, type Locale } from '@/lib/i18n';
import { formatPrice } from '@/lib/pricing';

export function CartView({ locale }: { locale: Locale }) {
  const t = copy[locale].cart;
  const items = useCart();
  const total = items.reduce((sum, i) => sum + itemUnitPrice(i) * i.qty, 0);
  const label = (key: 'size' | 'wrap' | 'card', id?: string) => options[key].find((o) => o.id === id)?.label[locale];

  if (items.length === 0)
    return (
      <div className="flex flex-col items-start gap-6">
        <p className="text-stone">{t.empty}</p>
        <Link href={href(locale, '/shop')} className="btn btn-ghost">
          {t.browse}
        </Link>
      </div>
    );

  return (
    <div className="flex flex-col gap-8">
      <ul className="flex flex-col divide-y divide-smoke border-y border-smoke">
        {items.map((item, index) => {
          const product = getProduct(item.slug)!;
          return (
            <li key={index} className="grid grid-cols-[5rem_1fr] gap-5 py-6 sm:grid-cols-[7rem_1fr_auto]">
              <Image src={product.images[0]} alt="" width={224} height={280} className="stage aspect-[4/5] w-full object-contain p-2" />
              <div className="flex flex-col gap-1 text-sm text-stone">
                <Link href={href(locale, `/shop/${product.slug}`)} className="font-display text-xl text-ivory hover:text-gold-pale">
                  {product.name[locale]}
                </Link>
                <p>{[label('size', item.size), label('wrap', item.wrap), item.card !== 'none' && label('card', item.card)].filter(Boolean).join(' · ')}</p>
                {item.message && <p className="italic">“{item.message}”</p>}
                <p>
                  {t.delivery}: <span className="tabular-nums">{item.date}</span>, {item.time}
                </p>
              </div>
              <div className="col-start-2 flex items-center justify-between gap-6 sm:col-start-3 sm:flex-col sm:items-end sm:justify-start">
                <p className="tabular-nums text-gold">
                  {formatPrice(itemUnitPrice(item) * item.qty, locale, site.currency)}
                  {item.qty > 1 && <span className="ml-2 text-stone">× {item.qty}</span>}
                </p>
                <button type="button" onClick={() => cart.remove(index)} className="text-sm text-stone underline underline-offset-4 hover:text-gold-pale">
                  {t.remove}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-col items-end gap-4">
        <p className="font-display text-3xl">
          <span className="mr-4 text-base text-stone">{t.total}</span>
          <span className="tabular-nums text-gold-pale">{formatPrice(total, locale, site.currency)}</span>
        </p>
        <button type="button" className="btn" disabled>
          {t.checkout}
        </button>
        <p className="text-sm text-stone">{t.checkoutNote}</p>
      </div>
    </div>
  );
}
