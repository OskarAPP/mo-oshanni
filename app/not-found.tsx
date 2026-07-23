import type { Viewport } from "next";
import Link from "next/link";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fffaf6" },
    { media: "(prefers-color-scheme: dark)", color: "#fffaf6" },
  ],
  colorScheme: "light",
};

export default function NotFound() {
  return (
    <section className="soft-card mx-auto max-w-xl p-8 text-center">
      <h1 className="font-heading text-3xl font-extrabold text-[#5b5161]">Producto no encontrado</h1>
      <p className="mt-2 text-[#857d8e]">Puede que haya cambiado de colección.</p>
      <Link href="/shop" className="mt-5 inline-block soft-pill bg-[#ffdccc] px-5 py-3 font-semibold text-[#5b5161]">
        Volver al catálogo
      </Link>
    </section>
  );
}
