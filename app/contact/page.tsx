import type { Viewport } from "next";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0ff" },
    { media: "(prefers-color-scheme: dark)", color: "#f5f0ff" },
  ],
  colorScheme: "light",
};

export default function ContactPage() {
  return (
    <section className="glass-card mx-auto max-w-2xl p-6">
      <h1 className="font-heading text-3xl font-extrabold text-[#3b2e4a]">Contáctanos</h1>
      <p className="mt-2 text-sm text-[#9689a4]">
        Escríbenos para pedidos especiales, mayoreo o personalización.
      </p>
      <form className="mt-5 space-y-3">
        <Input label="Nombre" name="name" placeholder="Tu nombre" />
        <Input label="Correo" name="email" placeholder="tu@email.com" type="email" />
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-[#6b5b7b]">Mensaje</span>
          <textarea
            name="message"
            rows={4}
            placeholder="Cuéntanos cómo podemos ayudarte..."
            className="w-full rounded-2xl border-none bg-white/60 px-3 py-2 text-sm text-[#3b2e4a] outline-none ring-2 ring-transparent focus:ring-[#c4b5fd]"
          />
        </label>
        <button
          type="button"
          className="rounded-full bg-[#ec4899] px-5 py-3 font-semibold text-white transition hover:bg-[#db2777]"
        >
          Enviar mensaje
        </button>
      </form>
    </section>
  );
}

function Input({
  label,
  name,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold text-[#6b5b7b]">{label}</span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        className="w-full rounded-2xl border-none bg-white/60 px-3 py-2 text-sm text-[#3b2e4a] outline-none ring-2 ring-transparent focus:ring-[#c4b5fd]"
      />
    </label>
  );
}
