import { copy } from '@/content/copy';
import { site } from '@/data/site';
import type { Locale } from '@/lib/i18n';
import { Wordmark } from './Header';

export function Footer({ locale }: { locale: Locale }) {
  const t = copy[locale].footer;
  return (
    <footer className="mt-32 border-t border-smoke">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 text-sm text-stone md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-10">
        <div className="flex flex-col gap-3 text-ivory">
          <Wordmark />
          <p className="text-stone">{t.tagline}</p>
        </div>
        <div>
          <p className="eyebrow mb-3">{t.contact}</p>
          <p>{site.phone}</p>
          <p>{site.email}</p>
          <p>{site.address[locale]}</p>
        </div>
        <div>
          <p className="eyebrow mb-3">{t.hours}</p>
          <p>{site.hours[locale]}</p>
        </div>
        <div>
          <p className="eyebrow mb-3">{t.delivery}</p>
          <p>{site.deliveryArea[locale]}</p>
        </div>
      </div>
      <p className="border-t border-smoke px-5 py-5 text-center text-xs text-stone">
        © {new Date().getFullYear()} {site.name}. {t.rights}.
      </p>
    </footer>
  );
}
