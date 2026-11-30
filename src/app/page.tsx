import React from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TrustStrip from "@/components/TrustStrip";
import SolutionsSection from "@/components/SolutionsSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import ComparisonSection from "@/components/ComparisonSection";
import BandwidthPlans from "@/components/BandwidthPlans";
import HowItWorksSection from "@/components/HowItWorksSection";
import IndustriesSection from "@/components/IndustriesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import OpticalInfrastructure from "@/components/OpticalInfrastructure";
import FaqSection from "@/components/FaqSection";
import FeasibilityForm from "@/components/FeasibilityForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="w-full bg-amitel-bg">
        <div className="flex flex-col w-full">
          <HeroSection />
          <TrustStrip />
          <SolutionsSection />
          <WhyChooseSection />
          <ComparisonSection />
          <BandwidthPlans />
          <HowItWorksSection />
          {/* <IndustriesSection />
          <TestimonialsSection />  */}
          {/* <OpticalInfrastructure /> */}
          {/* <FaqSection />
          <FeasibilityForm /> */}
        </div>
      </main>
      <Footer />
    </>
  );
}
