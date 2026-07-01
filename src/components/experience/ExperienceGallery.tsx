import Image from "next/image";
import { experiences } from "@/data/experience";

export function ExperienceGallery() {
  return (
    <div className="hidden md:grid md:grid-cols-[0.82fr_1.45fr_0.82fr] md:gap-6">
      {experiences.map((item, index) => (
        <figure
          key={item.id}
          className={`relative h-[390px] overflow-hidden ${index !== 1 ? "mt-14" : ""}`}
        >
          <Image src={item.image} alt={item.alt} fill sizes="(max-width: 768px) 50vw, 34vw" className="object-cover transition-transform duration-700 hover:scale-[1.025]" />
        </figure>
      ))}
    </div>
  );
}
