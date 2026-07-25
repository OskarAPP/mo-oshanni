import Image from "next/image";
import { testimonials } from "@/lib/catalog-data";
import { SectionTitle } from "@/components/ui/section-title";

export function TestimonialSection() {
  return (
    <section className="glass-card mb-8 p-5 md:p-6">
      <SectionTitle title="Mamás que nos recomiendan" subtitle="Historias reales de nuestra comunidad." />
      <div className="space-y-3">
        {testimonials.map((item) => (
          <article
            key={item.name}
            className="rounded-2xl bg-white/60 p-3"
            style={{
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.3)",
            }}
          >
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-[#c4b5fd]/40">
                <Image src={item.avatar} alt={item.name} fill sizes="40px" className="object-cover" />
              </div>
              <p className="font-heading font-bold text-[#3b2e4a]">{item.name}</p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#6b5b7b]">&ldquo;{item.text}&rdquo;</p>
          </article>
        ))}
      </div>
    </section>
  );
}
