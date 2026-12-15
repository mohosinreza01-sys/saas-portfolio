
import React from "react";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import ServicesSection from "@/components/sections/ServicesSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import ProcessSection from "@/components/sections/ProcessSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import ContactSection from "@/components/sections/ContactSection";

const Page = () => {
  return (
    <main className="w-full overflow-hidden">
      <Hero />
      <About />
      <ServicesSection />
      <PortfolioSection />
      <ProcessSection />
      <WhyChooseUs />
      <ContactSection />
    </main>
  );
};

export default Page;
