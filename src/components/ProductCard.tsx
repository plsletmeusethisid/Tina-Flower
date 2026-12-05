'use client';
import Image from 'next/image';
import Link from 'next/link';
import type { PointerEvent } from 'react';
import type { Product } from '@/data/products';
import { site } from '@/data/site';
import { href, type Locale } from '@/lib/i18n';
import { formatPrice } from '@/lib/pricing';

function tilt(e: PointerEvent<HTMLAnchorElement>) {
  if (e.pointerType !== 'mouse') return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
  e.currentTarget.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 8}deg`);
}

function rest(e: PointerEvent<HTMLAnchorElement>) {
  e.currentTarget.style.removeProperty('--rx');
  e.currentTarget.style.removeProperty('--ry');
}

export function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  return (
    <Link href={href(locale, `/shop/${product.slug}`)} onPointerMove={tilt} onPointerLeave={rest} className="tilt stage group flex flex-col gap-1 p-6">
      <Image
        src={product.images[0]}
        alt={product.summary[locale]}
        width={1000}
        height={1250}
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw"
        className="cutout mb-4 aspect-[4/5] w-full object-contain"
      />
      <h3 className="text-xl">{product.name[locale]}</h3>
      {locale === 'ko' && (
        <p lang="en" className="font-display text-base italic text-stone">
          {product.name.en}
        </p>
      )}
      <p className="mt-2 tabular-nums tracking-wide text-gold">{formatPrice(product.price, locale, site.currency)}</p>
    </Link>
  );
}
