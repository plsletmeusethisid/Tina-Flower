import type { Metadata } from 'next';
import { Cormorant_Garamond, Noto_Serif_KR } from 'next/font/google';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import '../globals.css';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { copy } from '@/content/copy';
import { site } from '@/data/site';
import { isLocale, locales } from '@/lib/i18n';

const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['300', '400', '500'], style: ['normal', 'italic'], variable: '--font-cormorant', display: 'swap' });
const notoSerifKr = Noto_Serif_KR({ weight: ['300', '400', '500'], variable: '--font-noto-serif-kr', display: 'swap', preload: false });

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: { default: copy[locale].meta.title, template: `%s · ${site.name}` }, description: copy[locale].meta.description };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} className={`${cormorant.variable} ${notoSerifKr.variable}`}>
      <body>
        {site.showPlaceholderNotice && <p className="bg-gold px-4 py-1 text-center text-xs tracking-wide text-onyx">{copy[locale].notice}</p>}
        <Header locale={locale} />
        <main>{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
