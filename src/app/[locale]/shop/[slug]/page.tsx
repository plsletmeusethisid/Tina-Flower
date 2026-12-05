import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductOptions } from '@/components/ProductOptions';
import { copy } from '@/content/copy';
import { categories, getProduct, products } from '@/data/products';
import { href, isLocale, locales } from '@/lib/i18n';

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => locales.flatMap((locale) => products.map((p) => ({ locale, slug: p.slug })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  return product && isLocale(locale) ? { title: product.name[locale], description: product.summary[locale] } : {};
}

export default async function ProductPage({ params }: Props) {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!isLocale(locale) || !product) notFound();
  const t = copy[locale].product;
  const category = categories.find((c) => c.id === product.category)!;

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 md:px-10">
      <Link href={href(locale, '/shop')} className="text-sm text-stone hover:text-gold-pale">
        ← {t.back}
      </Link>
      <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
        {/* Native scroll-snap gallery: swipe, trackpad or arrow keys. */}
        <div className="md:sticky md:top-24 md:self-start">
          <div tabIndex={0} role="group" aria-label={t.gallery} className="flex snap-x snap-mandatory gap-3 overflow-x-auto">
            {product.images.map((src, i) => {
              const cutout = src.startsWith('/products/');
              return (
                <Image
                  key={src}
                  src={src}
                  alt={i === 0 ? product.summary[locale] : `${product.name[locale]} ${i + 1}`}
                  width={1000}
                  height={1250}
                  priority={i === 0}
                  sizes="(min-width: 768px) 45vw, 90vw"
                  className={`aspect-[4/5] w-[88%] shrink-0 snap-center md:w-[92%] ${cutout ? 'stage cutout object-contain p-8' : 'border border-smoke object-cover'} ${product.images.length === 1 ? '!w-full' : ''}`}
                />
              );
            })}
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className="eyebrow">{category.label[locale]}</p>
            <h1 className="text-4xl md:text-6xl">{product.name[locale]}</h1>
            <p className="max-w-prose text-stone">{product.description[locale]}</p>
          </div>
          <ProductOptions product={product} locale={locale} />
        </div>
      </div>
    </div>
  );
}
