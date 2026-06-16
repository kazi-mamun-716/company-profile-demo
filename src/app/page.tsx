import Hero from "@/src/components/sections/Hero";
import TrustedCompanies from "@/src/components/sections/TrustedCompanies";
import ServicesOverview from "@/src/components/sections/ServicesOverview";
import WhyChooseUs from "@/src/components/sections/WhyChooseUs";
import Industries from "@/src/components/sections/Industries";
import FeaturedProjects from "@/src/components/sections/FeaturedProjects";
import Process from "@/src/components/sections/Process";
import Testimonials from "@/src/components/sections/Testimonials";
import FAQSection from "@/src/components/sections/FAQSection";
import CTA from "@/src/components/sections/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedCompanies />
      <ServicesOverview />
      <WhyChooseUs />
      <Industries />
      <FeaturedProjects />
      <Process />
      <Testimonials />
      <FAQSection />
      <CTA />
    </>
  );
}
