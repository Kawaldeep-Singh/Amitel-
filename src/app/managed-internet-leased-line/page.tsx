import type { Metadata } from "next";
import React from "react";
import Header from "@/components/Header";
import ServiceHero from "@/components/service/ServiceHero";
import ZigZagBenefits from "@/components/service/ZigZagBenefits";
import FeatureCards from "@/components/service/FeatureCards";
import ComparisonTable from "@/components/service/ComparisonTable";
import WifiAddonSection from "@/components/service/WifiAddonSection";
import ServiceDarkCta from "@/components/service/ServiceDarkCta";
import ServiceFaq from "@/components/service/ServiceFaq";
import FeasibilityForm from "@/components/FeasibilityForm";
import Footer from "@/components/Footer";
import {
  MANAGED_ILL_HERO,
  MANAGED_BENEFITS,
  MANAGED_FEATURES,
  MANAGED_COMPARISON,
  MANAGED_WIFI_ADDON,
  MANAGED_ILL_FAQS,
} from "@/data/managed-ill";

const PAGE_DESCRIPTION =
  "Amitel offers fully managed internet leased lines in Delhi NCR with fixed monthly pricing, zero CAPEX equipment, 24/7 monitoring, and expert network support.";

export const metadata: Metadata = {
  title: "Managed Internet Leased Line in Delhi NCR | Fully Managed Network | Amitel",
  description: PAGE_DESCRIPTION,
  openGraph: {
    title: "Managed Internet Leased Line in Delhi NCR | Fully Managed Network | Amitel",
    description: PAGE_DESCRIPTION,
    url: "https://amitel.in/managed-internet-leased-line",
    siteName: "Amitel",
    type: "website",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Managed Internet Leased Line",
  provider: {
    "@type": "Organization",
    name: "Amitel",
    url: "https://amitel.in",
  },
  areaServed: ["Delhi", "Noida", "Greater Noida", "Gurugram"],
  description: PAGE_DESCRIPTION,
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://amitel.in",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Managed Internet Leased Line",
      item: "https://amitel.in/managed-internet-leased-line",
    },
  ],
};

export default function ManagedInternetLeasedLinePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Header />
      <main className="w-full bg-amitel-bg">
        <div className="flex flex-col w-full">
          <ServiceHero
            breadcrumbLabel={MANAGED_ILL_HERO.breadcrumbLabel}
            eyebrow={MANAGED_ILL_HERO.eyebrow}
            titlePrefix={MANAGED_ILL_HERO.titlePrefix}
            titleHighlight={MANAGED_ILL_HERO.titleHighlight}
            titleSuffix={MANAGED_ILL_HERO.titleSuffix}
            subtitle={MANAGED_ILL_HERO.subtitle}
            chips={MANAGED_ILL_HERO.chips}
            image={MANAGED_ILL_HERO.image}
            imageAlt={MANAGED_ILL_HERO.imageAlt}
            floatingBadge={MANAGED_ILL_HERO.floatingBadge}
            defaultServiceName="Managed ILL"
          />

          <ZigZagBenefits
            eyebrow="Why Managed ILL"
            title="Complete Network Management From Setup to Support"
            items={MANAGED_BENEFITS}
            crossLink={{
              label: MANAGED_ILL_HERO.crossLinkLabel,
              text: MANAGED_ILL_HERO.crossLinkText,
              href: MANAGED_ILL_HERO.crossLinkHref,
            }}
          />

          <FeatureCards
            title="Key features of Amitel Managed Network"
            items={MANAGED_FEATURES}
          />

          <ComparisonTable
            title="Managed vs Unmanaged Leased Line"
            rows={MANAGED_COMPARISON}
          />

          <WifiAddonSection
            eyebrow={MANAGED_WIFI_ADDON.eyebrow}
            title={MANAGED_WIFI_ADDON.title}
            subtitle={MANAGED_WIFI_ADDON.subtitle}
            image={MANAGED_WIFI_ADDON.image}
            imageAlt={MANAGED_WIFI_ADDON.imageAlt}
            cards={MANAGED_WIFI_ADDON.cards}
          />

          <ServiceDarkCta
            heading="Let us manage your network, you run your business."
            subtitle="Eliminate multi-vendor IT headaches with proactive 24/7 monitoring, managed hardware, and dedicated engineer support."
          />

          <ServiceFaq
            items={MANAGED_ILL_FAQS}
            bgClass="bg-white"
          />

          <FeasibilityForm defaultService="managed-ill" />
        </div>
      </main>
      <Footer />
    </>
  );
}
