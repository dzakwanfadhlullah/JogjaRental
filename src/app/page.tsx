import { HeroSection } from "@/components/sections/HeroSection";
import { FleetSection } from "@/components/sections/FleetSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { BookingSection } from "@/components/sections/BookingSection";
import { AvailabilitySection } from "@/components/sections/AvailabilitySection";
import { Footer } from "@/components/layout/Footer";
import { localBusinessJsonLd, websiteJsonLd } from "@/lib/json-ld";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      <main className="page-shell">
        <HeroSection />
        <FleetSection />
        <ExperienceSection />
        <TrustSection />
        <BookingSection />
        <AvailabilitySection />
        <Footer />
      </main>
    </>
  );
}
