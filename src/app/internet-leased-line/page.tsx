import type { Metadata } from "next";
import React from "react";
import Header from "@/components/Header";
import ServiceHero from "@/components/service/ServiceHero";
import BenefitCards from "@/components/service/BenefitCards";
import PlansGrid from "@/components/service/PlansGrid";
import ChecklistWithImage from "@/components/service/ChecklistWithImage";
import AdvantagesSection from "@/components/service/AdvantagesSection";
import ComplementaryServices from "@/components/service/ComplementaryServices";
import ProcessSteps from "@/components/service/ProcessSteps";
import ServiceFaq from "@/components/service/ServiceFaq";
import FeasibilityForm from "@/components/FeasibilityForm";
import Footer from "@/components/Footer";
import {
  UPTIME_SLA,
  ILL_HERO,
  ILL_BENEFITS,
  ILL_PLANS,
  ILL_INCLUDED_CHECKLIST,
  ILL_ADVANTAGES,
  ILL_MINI_COMPARISON,
  ILL_COMPLEMENTARY_SERVICES,
  ILL_PROCESS_STEPS,
  ILL_FAQS,
} from "@/data/ill";

const PAGE_DESCRIPTION = `Amitel provides dedicated 1:1 internet leased lines in Delhi NCR with symmetric speeds, ${UPTIME_SLA} uptime SLA, static IPs, and 24/7 support delivered in 3 days.`;

export const metadata: Metadata = {
  title: "Internet Leased Line in Delhi NCR | Dedicated Symmetric Internet | Amitel",
  description: PAGE_DESCRIPTION,
  openGraph: {
    title: "Internet Leased Line in Delhi NCR | Dedicated Symmetric Internet | Amitel",
    description: PAGE_DESCRIPTION,
    url: "https://amitel.in/internet-leased-line",
    siteName: "Amitel",
    type: "website",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Internet Leased Line",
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
      name: "Internet Leased Line",
      item: "https://amitel.in/internet-leased-line",
    },
  ],
};

export default function InternetLeasedLinePage() {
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
            breadcrumbLabel={ILL_HERO.breadcrumbLabel}
            eyebrow={ILL_HERO.eyebrow}
            titlePrefix={ILL_HERO.titlePrefix}
            titleHighlight={ILL_HERO.titleHighlight}
            titleSuffix={ILL_HERO.titleSuffix}
            subtitle={ILL_HERO.subtitle}
            chips={ILL_HERO.chips}
            image={ILL_HERO.image}
            imageAlt={ILL_HERO.imageAlt}
            floatingBadge={ILL_HERO.floatingBadge}
            defaultServiceName="Internet Leased Line"
          />

          <BenefitCards
            eyebrow="Why Dedicated Fiber"
            title="Enterprise Connectivity Built for Speed and Reliability"
            items={ILL_BENEFITS}
            crossLink={{
              label: ILL_HERO.crossLinkLabel,
              text: ILL_HERO.crossLinkText,
              href: ILL_HERO.crossLinkHref,
            }}
          />

          <PlansGrid
            eyebrow="Plans"
            title="Choose the dedicated internet plan for your business"
            plans={ILL_PLANS}
            serviceParam="ill"
          />

          <ChecklistWithImage
            eyebrow="What You Get"
            title="Everything Included in Your Leased Line"
            items={ILL_INCLUDED_CHECKLIST}
            image="/images/services/ill-included.jpg"
            imageAlt="Everything included with Amitel Internet Leased Line service"
          />

          <AdvantagesSection
            eyebrow="Advantages"
            title="Why a leased line beats a traditional internet connection"
            subtitle="Leased line services offer a number of advantages over traditional internet connections"
            advantages={ILL_ADVANTAGES}
            image="/images/services/ill-advantages.jpg"
            imageAlt="Advantages of dedicated internet leased lines over shared broadband"
            miniComparison={ILL_MINI_COMPARISON}
          />

          <ComplementaryServices
            title="Check out these complimentary services"
            items={ILL_COMPLEMENTARY_SERVICES}
          />

          <ProcessSteps steps={ILL_PROCESS_STEPS} />

          <ServiceFaq
            items={ILL_FAQS}
            bgClass="bg-amitel-bg"
          />

          <FeasibilityForm defaultService="ill" />
        </div>
      </main>
      <Footer />
    </>
  );
}
