"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type Slide = {
  eyebrow: string;
  title: string;
  cta: { label: string; href: string };
  image: string;
};

export function HeroSlider({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <section className="relative h-[520px] overflow-hidden bg-[#cfe3f2] lg:h-[680px]" aria-roledescription="carousel">
      {slides.map((s, idx) => (
        <div
          key={s.title}
          className={`absolute inset-0 transition-opacity duration-1000 ${idx === i ? "opacity-100" : "pointer-events-none opacity-0"}`}
          aria-hidden={idx !== i}
        >
          <div className="absolute inset-y-0 right-0 w-full lg:w-[58%]">
            <Image src={s.image} alt="" fill priority={idx === 0} sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover object-center" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#cfe3f2] via-[#cfe3f2]/70 to-transparent lg:from-42% lg:via-[#cfe3f2]/0 lg:via-60%" />
          <div className="container-site relative flex h-full flex-col justify-center">
            <p className="font-heading text-[13px] uppercase tracking-[0.12em] text-accent">{s.eyebrow}</p>
            <h2 className="mt-4 max-w-[520px] font-heading text-[40px] font-normal leading-tight text-accent lg:text-[64px]">
              {s.title}
            </h2>
            <Link href={s.cta.href} className="link-underline mt-8 w-fit text-[15px] font-medium text-ink">
              {s.cta.label}
            </Link>
          </div>
        </div>
      ))}
      {slides.length > 1 && (
        <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.title}
              onClick={() => setI(idx)}
              aria-label={`Show slide ${idx + 1}`}
              className={`h-2.5 w-2.5 rounded-full border border-ink ${idx === i ? "bg-ink" : "bg-transparent"}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
