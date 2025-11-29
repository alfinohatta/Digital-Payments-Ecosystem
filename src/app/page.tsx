import { AboutSection } from "@/components/sections/about-section";
import { CareersSection } from "@/components/sections/careers-section";
import { CollectionsSection } from "@/components/sections/collections-section";
import { ContactSection } from "@/components/sections/contact-section";
import { EventsSection } from "@/components/sections/events-section";
import { FaqSection } from "@/components/sections/faq-section";
import { HomeSection } from "@/components/sections/home-section";
import { PartnersSection } from "@/components/sections/partners-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HomeSection />
      <AboutSection />
      <ServicesSection />
      <CollectionsSection />
      <PricingSection />
      <TestimonialsSection />
      <PartnersSection />
      <EventsSection />
      <FaqSection />
      <CareersSection />
      <ContactSection />
    </div>
  );
}
