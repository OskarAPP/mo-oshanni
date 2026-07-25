export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-4">
      <h2 className="font-heading text-2xl font-extrabold text-[#3b2e4a]">{title}</h2>
      {subtitle && <p className="mt-1 text-sm text-[#9689a4]">{subtitle}</p>}
    </div>
  );
}
