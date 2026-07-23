import Image from "next/image";
import { testimonials } from "@/lib/catalog-data";
import { SectionTitle } from "@/components/ui/section-title";

export function TestimonialSection() {
  return (
    <section className="soft-card mb-8 bg-[#fff6f2] p-5 md:p-6">
      <SectionTitle title="Mamás que nos recomiendan" subtitle="Historias reales de nuestra comunidad." />
      <div className="space-y-3">
        {testimonials.map((item) => (
          <article key={item.name} className="rounded-2xl bg-white p-3">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-full">
                <Image src={item.avatar} alt={item.name} fill sizes="40px" className="object-cover" />
              </div>
              <p className="font-heading font-bold text-[#5b5161]">{item.name}</p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#6f6675]">“{item.text}”</p>
          </article>
        ))}
      </div>
    </section>
  );
}
