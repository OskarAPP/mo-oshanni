"use client";

import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

export function SoftAccordion({
  items,
}: {
  items: { title: string; content: string }[];
}) {
  const [open, setOpen] = useState(0);

  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <article key={item.title} className="rounded-2xl bg-white p-3 shadow-sm">
          <button
            onClick={() => setOpen((current) => (current === index ? -1 : index))}
            className="flex w-full items-center justify-between text-left"
          >
            <span className="font-semibold text-[#5b5161]">{item.title}</span>
            <ChevronDownIcon
              className={`h-4 w-4 text-[#857d8e] transition ${open === index ? "rotate-180" : ""}`}
            />
          </button>
          {open === index && <p className="mt-2 text-sm text-[#6f6675]">{item.content}</p>}
        </article>
      ))}
    </div>
  );
}

