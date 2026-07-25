"use client";

import { animate, motion, useMotionValue } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { heroSlides } from "@/lib/catalog-data";

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => {
        const next = (current + 1) % heroSlides.length;
        animate(x, -next * containerWidth, {
          type: "spring",
          stiffness: 300,
          damping: 30,
        });
        return next;
      });
    }, 4500);
    return () => clearInterval(timer);
  }, [containerWidth, x]);

  const goTo = (index: number) => {
    setActive(index);
    animate(x, -index * containerWidth, {
      type: "spring",
      stiffness: 300,
      damping: 30,
    });
  };

  const handleDragEnd = (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
    const threshold = containerWidth * 0.2;
    const vxThreshold = 300;

    if (info.offset.x < -threshold || info.velocity.x < -vxThreshold) {
      const next = Math.min(active + 1, heroSlides.length - 1);
      goTo(next);
    } else if (info.offset.x > threshold || info.velocity.x > vxThreshold) {
      const prev = Math.max(active - 1, 0);
      goTo(prev);
    } else {
      goTo(active);
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative mb-8 overflow-hidden rounded-[2.5rem]"
      style={{
        boxShadow: "0 12px 40px rgba(167, 139, 250, 0.15)",
      }}
    >
      <motion.div
        className="flex"
        style={{ x }}
        drag="x"
        dragConstraints={{
          left: -(heroSlides.length - 1) * containerWidth,
          right: 0,
        }}
        dragElastic={0.12}
        onDragEnd={handleDragEnd}
      >
        {heroSlides.map((slide) => (
          <div
            key={slide.title}
            className="relative h-[340px] shrink-0 md:h-[430px]"
            style={{ width: containerWidth || "100%" }}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
              className="pointer-events-none object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3b2e4a]/50 via-[#3b2e4a]/15 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div
                className="inline-block rounded-2xl px-4 py-3"
                style={{
                  background: "rgba(255, 255, 255, 0.2)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  border: "1px solid rgba(255, 255, 255, 0.25)",
                }}
              >
                <p className="font-heading text-2xl font-extrabold leading-tight text-white md:text-3xl">
                  {slide.title}
                </p>
                <p className="mt-1 max-w-sm text-sm text-white/85 md:text-base">
                  {slide.subtitle}
                </p>
              </div>
              <Link
                href="/shop"
                className="mt-3 inline-block rounded-full bg-[#ec4899] px-5 py-2.5 font-semibold text-white transition hover:bg-[#db2777]"
              >
                {slide.cta}
              </Link>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Indicators */}
      <div className="absolute bottom-5 right-5 flex gap-2">
        {heroSlides.map((item, index) => (
          <button
            key={item.title}
            onClick={() => goTo(index)}
            className={`h-2.5 rounded-full transition-all ${
              active === index
                ? "w-7 bg-white"
                : "w-2.5 bg-white/50"
            }`}
            aria-label={`Ir a banner ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
