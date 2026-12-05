import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CartView } from '@/components/CartView';
import { copy } from '@/content/copy';
import { isLocale } from '@/lib/i18n';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? { title: copy[locale].cart.title } : {};
}

export default async function CartPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <div className="mx-auto max-w-4xl px-5 pt-16 md:px-10">
      <h1 className="mb-10 text-5xl md:text-7xl">{copy[locale].cart.title}</h1>
      <CartView locale={locale} />
    </div>
  );
}
