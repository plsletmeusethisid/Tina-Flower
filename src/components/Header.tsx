'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { copy } from '@/content/copy';
import { href, type Locale } from '@/lib/i18n';
import { useCart } from '@/lib/cart';

export function Wordmark() {
  return <span className="whitespace-nowrap font-display text-sm font-light uppercase tracking-[0.3em] md:text-xl md:tracking-[0.42em]">Tina Flower</span>;
}

export function Header({ locale }: { locale: Locale }) {
  const t = copy[locale].nav;
  const path = usePathname().replace(/^\/(en|ko)(?=\/|$)/, '') || '/';
  const other: Locale = locale === 'ko' ? 'en' : 'ko';
  const count = useCart().reduce((n, i) => n + i.qty, 0);

  return (
    <header className="sticky top-0 z-40 border-b border-smoke/70 bg-onyx/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-10">
        <Link href={href(locale, '/')} aria-label={t.home}>
          <Wordmark />
        </Link>
        <nav className="flex items-center gap-4 whitespace-nowrap text-sm tracking-wide text-stone md:gap-8">
          <Link href={href(locale, '/shop')} className="transition-colors hover:text-gold-pale">
            {t.shop}
          </Link>
          <Link href={href(locale, '/cart')} className="transition-colors hover:text-gold-pale">
            {t.cart}
            {count > 0 && <span className="ml-1.5 tabular-nums text-gold">{count}</span>}
          </Link>
          <Link href={href(other, path)} lang={other} hrefLang={other} className="text-gold transition-colors hover:text-gold-pale">
            {t.language}
          </Link>
        </nav>
      </div>
    </header>
  );
}
