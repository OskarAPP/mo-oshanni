import type { Viewport } from "next";
import Link from "next/link";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0ff" },
    { media: "(prefers-color-scheme: dark)", color: "#f5f0ff" },
  ],
  colorScheme: "light",
};

export default function NotFound() {
  return (
    <section className="glass-card mx-auto max-w-xl p-8 text-center">
      <h1 className="font-heading text-3xl font-extrabold text-[#3b2e4a]">Producto no encontrado</h1>
      <p className="mt-2 text-[#9689a4]">Puede que haya cambiado de colección.</p>
      <Link
        href="/shop"
        className="mt-5 inline-block rounded-full bg-[#ec4899] px-5 py-3 font-semibold text-white transition hover:bg-[#db2777]"
      >
        Volver al catálogo
      </Link>
    </section>
  );
}
