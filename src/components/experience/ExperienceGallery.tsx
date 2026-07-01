import Image from "next/image";
import { experiences } from "@/data/experience";

export function ExperienceGallery() {
  return (
    <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-[var(--page-gutter)] pb-3 md:grid md:grid-cols-[0.82fr_1.45fr_0.82fr] md:gap-6 md:overflow-visible md:px-0 md:pb-0">
      {experiences.map((item, index) => (
        <figure
          key={item.id}
          className={`relative h-[320px] w-[78vw] shrink-0 snap-center overflow-hidden sm:w-[62vw] md:h-[390px] md:w-auto ${index !== 1 ? "md:mt-14" : ""}`}
        >
          <Image src={item.image} alt={item.alt} fill sizes="(max-width: 768px) 50vw, 34vw" className="object-cover transition-transform duration-700 hover:scale-[1.025]" />
        </figure>
      ))}
    </div>
  );
}
