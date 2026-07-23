"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroSlides } from "@/lib/catalog-data";

export function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[active];

  return (
    <section className="relative mb-8 overflow-hidden rounded-[2rem] soft-shadow">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.title}
          initial={{ opacity: 0.6, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.5, scale: 1.01 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative h-[340px] md:h-[430px]"
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#4b4453]/40 via-[#4b4453]/15 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="font-heading text-3xl font-extrabold leading-tight text-white md:text-4xl">
              {slide.title}
            </p>
            <p className="mt-2 max-w-sm text-sm text-[#fff8f4] md:text-base">{slide.subtitle}</p>
            <Link
              href="/shop"
              className="mt-4 inline-block soft-pill bg-[#ffdccc] px-5 py-2.5 font-semibold text-[#5b5161] transition hover:bg-[#f7cfbc]"
            >
              {slide.cta}
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-5 right-5 flex gap-2">
        {heroSlides.map((item, index) => (
          <button
            key={item.title}
            onClick={() => setActive(index)}
            className={`h-2.5 rounded-full transition ${
              active === index ? "w-7 bg-white" : "w-2.5 bg-white/65"
            }`}
            aria-label={`Ir a banner ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
