'use client';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';

// three.js is only downloaded on desktop, after the page is idle, and never for reduced-motion or data-saver visitors.
const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false });

type Props = { eyebrow: string; title: string; body: string; cta: string; shopHref: string; alt: string };

export function Hero({ eyebrow, title, body, cta, shopHref, alt }: Props) {
  const [use3d, setUse3d] = useState(false);
  const [ready, setReady] = useState(false);
  const markReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const capable = matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!capable || saveData) return;
    const id = setTimeout(() => setUse3d(true), 300);
    return () => clearTimeout(id);
  }, []);

  return (
    // Tall on desktop so scrolling turns the bouquet; one screen on phones.
    <section className={use3d ? 'relative h-[180vh]' : 'relative'}>
      <div className="stage sticky top-16 flex h-[calc(100svh-4rem)] min-h-[34rem] items-end overflow-hidden border-x-0 border-t-0">
        <Image
          src="/products/blush-pedestal-1.webp"
          alt={alt}
          width={1000}
          height={1250}
          priority
          sizes="(min-width: 768px) 45vw, 90vw"
          className={`cutout absolute inset-x-0 top-[6%] mx-auto h-[62%] w-auto object-contain transition-opacity duration-300 md:left-auto md:right-[8%] md:top-[8%] md:mx-0 md:h-[84%] ${ready ? 'opacity-0' : ''}`}
        />
        {use3d && <HeroScene onReady={markReady} />}
        <div className="relative z-10 flex max-w-2xl flex-col gap-5 px-5 pb-12 md:px-10 md:pb-20">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="whitespace-pre-line text-4xl leading-[1.15] md:text-7xl md:leading-[1.08]">{title}</h1>
          <p className="max-w-md text-stone">{body}</p>
          <div>
            <Link href={shopHref} className="btn">
              {cta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
