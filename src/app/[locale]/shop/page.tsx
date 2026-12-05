import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductCard } from '@/components/ProductCard';
import { copy } from '@/content/copy';
import { categories, products } from '@/data/products';
import { href, isLocale } from '@/lib/i18n';

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ category?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? { title: copy[locale].shop.title } : {};
}

export default async function Shop({ params, searchParams }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = copy[locale].shop;
  const { category } = await searchParams;
  const active = categories.find((c) => c.id === category)?.id;
  const shown = active ? products.filter((p) => p.category === active) : products;
  const base = href(locale, '/shop');

  return (
    <div className="mx-auto max-w-7xl px-5 pt-16 md:px-10">
      <h1 className="mb-10 text-5xl md:text-7xl">{t.title}</h1>
      <nav className="mb-12 flex flex-wrap gap-2">
        <Link href={base} className="chip" aria-current={!active}>
          {t.all}
        </Link>
        {categories.map((c) => (
          <Link key={c.id} href={`${base}?category=${c.id}`} className="chip" aria-current={active === c.id}>
            {c.label[locale]}
          </Link>
        ))}
      </nav>
      {shown.length === 0 ? (
        <p className="py-20 text-stone">{t.empty}</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <ProductCard key={p.slug} product={p} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}
