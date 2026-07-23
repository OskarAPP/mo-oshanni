import type { Viewport } from "next";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fff7f2" },
    { media: "(prefers-color-scheme: dark)", color: "#fff7f2" },
  ],
  colorScheme: "light",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-2xl soft-card p-6">
      <h1 className="font-heading text-3xl font-extrabold text-[#5b5161]">Contáctanos</h1>
      <p className="mt-2 text-sm text-[#857d8e]">
        Escríbenos para pedidos especiales, mayoreo o personalización.
      </p>
      <form className="mt-5 space-y-3">
        <Input label="Nombre" name="name" placeholder="Tu nombre" />
        <Input label="Correo" name="email" placeholder="tu@email.com" type="email" />
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-[#6f6675]">Mensaje</span>
          <textarea
            name="message"
            rows={4}
            placeholder="Cuéntanos cómo podemos ayudarte..."
            className="w-full rounded-2xl border-none bg-[#fff6f2] px-3 py-2 text-sm text-[#5b5161] outline-none ring-2 ring-transparent focus:ring-[#ffdccc]"
          />
        </label>
        <button type="button" className="soft-pill bg-[#d9a8a0] px-5 py-3 font-semibold text-white">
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
      <span className="mb-1 block text-sm font-semibold text-[#6f6675]">{label}</span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        className="w-full rounded-2xl border-none bg-[#fff6f2] px-3 py-2 text-sm text-[#5b5161] outline-none ring-2 ring-transparent focus:ring-[#ffdccc]"
      />
    </label>
  );
}
