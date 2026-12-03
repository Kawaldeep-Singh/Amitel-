import type { Metadata } from "next";
import React from "react";
import Header from "@/components/Header";
import AboutHero from "@/components/about/AboutHero";
import WhoWeAre from "@/components/about/WhoWeAre";
import AboutStats from "@/components/about/AboutStats";
import MissionVision from "@/components/about/MissionVision";
import OurNetwork from "@/components/about/OurNetwork";
import Journey from "@/components/about/Journey";
import Leadership from "@/components/about/Leadership";
import Credentials from "@/components/about/Credentials";
import AboutCta from "@/components/about/AboutCta";
import FeasibilityForm from "@/components/FeasibilityForm";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Amitel | Internet Leased Line Provider in Delhi NCR",
  description:
    "Amitel is a dedicated internet leased line and managed network provider delivering SLA-backed symmetrical connectivity for businesses across Delhi NCR.",
  openGraph: {
    title: "About Amitel | Internet Leased Line Provider in Delhi NCR",
    description:
      "Amitel is a dedicated internet leased line and managed network provider delivering SLA-backed symmetrical connectivity for businesses across Delhi NCR.",
    url: "https://amitel.in/about-us",
    siteName: "Amitel",
    type: "website",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Amitel",
  url: "https://amitel.in",
  logo: "/amitel-logo-nav.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: "C25, 1st Floor, C Block, Sector 8",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    postalCode: "201301",
    addressCountry: "IN",
  },
  telephone: "+91 7678209090",
  email: "Info@amitel.in",
  sameAs: [
    "https://www.linkedin.com/in/amitel-business-1b8843266/",
    "https://www.facebook.com/profile.php?id=100090391782477",
    "https://twitter.com/Amitel_internet",
    "https://www.instagram.com/amitel_business/",
  ],
};

export default function AboutUsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Header />
      <main className="w-full bg-amitel-bg">
        <div className="flex flex-col w-full">
          <AboutHero />
          <WhoWeAre />
          <AboutStats />
          <MissionVision />
          <OurNetwork />
          <Journey />
          <Leadership />
          <Credentials />
          <AboutCta />
          <FeasibilityForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
