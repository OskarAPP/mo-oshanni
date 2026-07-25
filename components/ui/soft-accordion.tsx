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
        <article
          key={item.title}
          className="rounded-2xl bg-white/60 p-3 shadow-sm"
          style={{
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.3)",
          }}
        >
          <button
            onClick={() => setOpen((current) => (current === index ? -1 : index))}
            className="flex w-full items-center justify-between text-left"
          >
            <span className="font-semibold text-[#3b2e4a]">{item.title}</span>
            <ChevronDownIcon
              className={`h-4 w-4 text-[#9689a4] transition ${open === index ? "rotate-180" : ""}`}
            />
          </button>
          {open === index && <p className="mt-2 text-sm text-[#6b5b7b]">{item.content}</p>}
        </article>
      ))}
    </div>
  );
}
