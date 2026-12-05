import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Hero } from '@/components/Hero';
import { ProductCard } from '@/components/ProductCard';
import { copy } from '@/content/copy';
import { products } from '@/data/products';
import { href, isLocale } from '@/lib/i18n';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = copy[locale];
  const hero = products.find((p) => p.slug === 'blush-pedestal')!;

  return (
    <>
      <Hero {...t.hero} shopHref={href(locale, '/shop')} alt={hero.summary[locale]} />

      <section className="mx-auto max-w-7xl px-5 pt-28 md:px-10">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 className="text-3xl md:text-5xl">{t.featured.title}</h2>
          <Link href={href(locale, '/shop')} className="text-sm text-gold underline underline-offset-8 hover:text-gold-pale">
            {t.featured.all}
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.filter((p) => p.featured).map((p) => (
            <ProductCard key={p.slug} product={p} locale={locale} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pt-32 md:grid-cols-2 md:gap-20 md:px-10">
        <Image src="/generated/phalaenopsis-garden-styled.webp" alt={products[0].summary[locale]} width={1400} height={1750} sizes="(min-width: 768px) 50vw, 100vw" className="w-full border border-smoke" />
        <div className="flex flex-col gap-6">
          <p className="eyebrow">{t.atelier.eyebrow}</p>
          <h2 className="text-4xl md:text-6xl">{t.atelier.title}</h2>
          <p className="max-w-md text-stone">{t.atelier.body}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-32 md:px-10">
        <h2 className="mb-10 text-3xl md:text-5xl">{t.occasions.title}</h2>
        <div className="grid border-y border-smoke md:grid-cols-3 md:divide-x md:divide-smoke">
          {t.occasions.items.map((o, i) => (
            <Link key={o.id} href={`${href(locale, '/shop')}?category=${o.id}`} className="group flex flex-col gap-3 border-b border-smoke py-10 last:border-b-0 md:border-b-0 md:px-10 md:first:pl-0">
              <span className="font-display text-sm tabular-nums text-gold">0{i + 1}</span>
              <h3 className="text-3xl transition-colors group-hover:text-gold-pale">{o.title}</h3>
              <p className="text-sm text-stone">{o.body}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 pt-28 md:grid-cols-3 md:px-10">
        {t.promise.map((p) => (
          <div key={p.title} className="flex flex-col gap-2">
            <h3 className="text-xl text-gold-pale">{p.title}</h3>
            <p className="text-sm text-stone">{p.body}</p>
          </div>
        ))}
      </section>
    </>
  );
}
