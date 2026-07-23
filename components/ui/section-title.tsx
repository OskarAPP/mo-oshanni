export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-4">
      <h2 className="font-heading text-2xl font-extrabold text-[#5b5161]">{title}</h2>
      {subtitle && <p className="mt-1 text-sm text-[#857d8e]">{subtitle}</p>}
    </div>
  );
}

