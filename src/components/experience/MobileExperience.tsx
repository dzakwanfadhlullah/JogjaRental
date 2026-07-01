"use client";

import Image from "next/image";
import { useState } from "react";
import { experiences } from "@/data/experience";

const offsets = [
  "translateX(0)",
  "translateX(calc(-100vw + 52px))",
  "translateX(calc(-200vw + 104px))",
];

export function MobileExperience() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <div className="md:hidden">
      <div className="flex items-center justify-center gap-1" role="tablist" aria-label="Aspek pengalaman">
        {experiences.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="mobile-experience-filmstrip"
              onClick={() => setActiveIndex(index)}
              className={`min-h-12 border px-4 text-[13px] ${
                isActive ? "border-[var(--line)] text-[var(--text)]" : "border-transparent text-[var(--muted)]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div id="mobile-experience-filmstrip" role="tabpanel" className="mt-9 overflow-hidden">
        <div
          className="flex gap-2 transition-transform duration-500"
          style={{ transform: offsets[activeIndex] }}
        >
          {experiences.map((item) => (
            <figure
              key={item.id}
              className="relative h-[240px] w-[calc(100vw-48px)] shrink-0 overflow-hidden"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="calc(100vw - 48px)"
                className="object-cover"
              />
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
