import type { Viewport } from "next";
import Image from "next/image";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fff2ea" },
    { media: "(prefers-color-scheme: dark)", color: "#fff2ea" },
  ],
  colorScheme: "light",
};

export default function AboutPage() {
  return (
    <section className="grid gap-6 md:grid-cols-2">
      <div className="soft-card p-6">
        <p className="text-xs font-bold uppercase tracking-wide text-[#857d8e]">Nuestra artesana</p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold text-[#5b5161]">
          Hecho a mano con amor en México
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#6f6675]">
          Lazitos Boutique nace de la pasión por crear accesorios suaves, tiernos y duraderos para
          niñas. Cada pieza se corta y cose a mano, cuidando textura, color y seguridad para el
          cabello sensible.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#6f6675]">
          Nuestro propósito es acompañar momentos especiales de la infancia con detalles delicados
          que también funcionen para el día a día.
        </p>
      </div>
      <div className="soft-card relative h-80 overflow-hidden p-2 md:h-auto">
        <div className="relative h-full overflow-hidden rounded-[1.25rem]">
          <Image
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=80"
            alt="Artesana de Lazitos Boutique"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
