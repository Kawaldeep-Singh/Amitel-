// CONFIRM actual SLA (old site showed both 99.5% and 99.95%)
export const UPTIME_SLA = "99.5%";

export interface BenefitCardItem {
  title: string;
  description: string;
  image: string;
  alt: string;
  iconName: "gauge" | "shield" | "zap" | "activity";
}

export interface PlanItem {
  slug: string;
  bandwidth: string;
  idealFor: string;
  bestFor: string[];
  isPopular?: boolean;
  iconName: "wifi" | "layers" | "zap" | "server" | "globe";
}

export interface ChecklistItem {
  text: string;
  hasFreeBadge?: boolean;
}

export interface AdvantageItem {
  title: string;
  description: string;
}

export interface MiniComparisonRow {
  feature: string;
  broadband: string;
  leasedLine: string;
}

export interface ComplementaryServiceItem {
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
  timeline: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export const ILL_HERO = {
  breadcrumbLabel: "Internet Leased Line",
  eyebrow: "Internet Leased Line",
  titlePrefix: "Don\u2019t like to share?",
  titleHighlight: "Go dedicated",
  titleSuffix: "and maximise your internet speed.",
  subtitle:
    "Get dedicated, symmetric bandwidth over a dedicated fiber link, built for businesses that cannot afford slow or unstable internet.",
  chips: ["Up to 10 Gbps", "Symmetric Speeds", `${UPTIME_SLA} Uptime SLA`],
  image: "/images/services/ill-hero.jpg",
  imageAlt: "Amitel dedicated optical fiber internet leased line infrastructure",
  floatingBadge: "3-Day Delivery",
  crossLinkLabel: "Need it fully managed?",
  crossLinkText: "Explore Managed Internet Leased Line",
  crossLinkHref: "/managed-internet-leased-line",
};

export const ILL_BENEFITS: BenefitCardItem[] = [
  {
    title: "Uncompromised Bandwidth",
    description:
      "Get the full symmetric bandwidth that you subscribed for, so you can experience balanced upload and download speed at all times, with a guaranteed committed information rate on-net.",
    image: "/images/services/ill-benefit-1.jpg",
    alt: "Uncompromised dedicated symmetrical internet bandwidth",
    iconName: "gauge",
  },
  {
    title: "Enterprise Grade Reliability",
    description:
      "We provide a dedicated fiber link to the internet, prioritizing your traffic to meet your specific demands.",
    image: "/images/services/ill-benefit-2.jpg",
    alt: "Dedicated optical fiber link for enterprise reliability",
    iconName: "shield",
  },
  {
    title: "Runway Speeds",
    description:
      "Up to 10Gbps of uninterrupted internet speeds and dedicated connectivity at your fingertips.",
    image: "/images/services/ill-benefit-3.jpg",
    alt: "High-capacity 10Gbps enterprise fiber connectivity",
    iconName: "zap",
  },
  {
    title: "High Network Performance",
    description: `Enjoy guaranteed committed information rate on-net with ultra-low network latency, jitter and packet loss. Dedicated bandwidth and symmetric speeds with uptime of ${UPTIME_SLA}.`,
    image: "/images/services/ill-benefit-4.jpg",
    alt: "High network performance with ultra-low latency and packet loss",
    iconName: "activity",
  },
];

export const ILL_PLANS: PlanItem[] = [
  {
    slug: "10-mbps",
    bandwidth: "10 Mbps",
    idealFor: "Ideal for 5 to 10 employees",
    bestFor: [
      "Email and light web browsing",
      "Cloud apps like Zoho and Office 365",
      "VoIP calls",
    ],
    iconName: "wifi",
  },
  {
    slug: "50-mbps",
    bandwidth: "50 Mbps",
    idealFor: "Ideal for 25 to 50 employees",
    bestFor: [
      "Daily cloud and ERP usage",
      "Video conferencing",
      "Regular uploads and downloads",
    ],
    iconName: "layers",
  },
  {
    slug: "100-mbps",
    bandwidth: "100 Mbps",
    idealFor: "Ideal for 50 to 100 employees",
    bestFor: [
      "Multiple video calls at once",
      "Cloud backups and file sharing",
      "CRM and ERP at scale",
    ],
    isPopular: true,
    iconName: "zap",
  },
  {
    slug: "200-mbps",
    bandwidth: "200 Mbps",
    idealFor: "Ideal for 100 to 200 employees",
    bestFor: [
      "Heavy cloud workloads",
      "Large file transfers",
      "Multi-department offices",
    ],
    iconName: "server",
  },
  {
    slug: "1-gbps",
    bandwidth: "1 Gbps",
    idealFor: "Ideal for 200+ employees",
    bestFor: [
      "Data-intensive applications",
      "Hosting and servers",
      "Large campuses and enterprises",
    ],
    iconName: "globe",
  },
];

export const ILL_INCLUDED_CHECKLIST: ChecklistItem[] = [
  { text: "Flexible contract period" },
  { text: "Fast delivery of service within 3 days" },
  { text: `${UPTIME_SLA} service up-time SLA` },
  { text: "On-net ultra-low network latency, jitter and packet loss" },
  { text: "Dedicated bandwidth and symmetric speeds" },
  { text: "Guaranteed committed information rate on-net" },
  { text: "Dedicated relationship officer and 24/7 support team" },
  { text: "FREE optional 1 Static WAN IP or 8 Static LAN IP", hasFreeBadge: true },
  { text: "FREE optional bandwidth utilisation report service", hasFreeBadge: true },
  { text: "Optional enterprise-grade router" },
];

export const ILL_ADVANTAGES: AdvantageItem[] = [
  {
    title: "Dedicated bandwidth",
    description:
      "Leased lines offer a dedicated bandwidth that is guaranteed to be available at all times. This means that you won't experience any slowdown or lag, even during peak traffic hours.",
  },
  {
    title: "Symmetrical speeds",
    description:
      "Leased lines offer symmetrical upload and download speeds, which means that you can upload files as quickly as you can download them.",
  },
  {
    title: "Reliability",
    description:
      "Leased lines are highly reliable and offer a consistent connection. This is essential for businesses that rely on the internet for critical operations.",
  },
];

export const ILL_MINI_COMPARISON: MiniComparisonRow[] = [
  {
    feature: "Bandwidth",
    broadband: "Shared",
    leasedLine: "Dedicated",
  },
  {
    feature: "Speed",
    broadband: "Asymmetric",
    leasedLine: "Symmetric",
  },
  {
    feature: "Uptime",
    broadband: "No guarantee",
    leasedLine: "SLA-backed",
  },
];

export const ILL_COMPLEMENTARY_SERVICES: ComplementaryServiceItem[] = [
  {
    title: "Secured Internet",
    description: "With our Managed Firewall Services",
    image: "/images/services/ill-comp-1.png",
    alt: "Managed Firewall Services for Secured Internet",
  },
  {
    title: "Anti-Spam",
    description: "With our Managed WiFi Services",
    image: "/images/services/ill-comp-2.png",
    alt: "Managed WiFi Services and Anti-Spam protection",
  },
  {
    title: "Network Management",
    description: "With our Managed CPE Services",
    image: "/images/services/ill-comp-3.png",
    alt: "Managed CPE Services for Enterprise Network Management",
  },
  {
    title: "Crystal Clear Voice",
    description: "With our high-end voice service",
    image: "/images/services/ill-comp-4.png",
    alt: "High-end enterprise voice connectivity service",
  },
];

export const ILL_PROCESS_STEPS: ProcessStepItem[] = [
  {
    step: "01",
    title: "Share your requirement",
    description:
      "Share your office address and bandwidth needs via the enquiry form or call +91 76782 09090.",
    timeline: "Response within 15 minutes",
  },
  {
    step: "02",
    title: "Free feasibility check",
    description:
      "Our optical engineering team verifies dark fiber paths and PoP availability at your location.",
    timeline: "Within 2 hours",
  },
  {
    step: "03",
    title: "Installation within 3 days",
    description:
      "Physical fiber termination, testing, and provisioning completed smoothly at your premises.",
    timeline: "Within 3 days",
  },
  {
    step: "04",
    title: "Go live with 24/7 support",
    description:
      "Your dedicated 1:1 line goes live with proactive monitoring and a 24/7 support team.",
    timeline: `${UPTIME_SLA} Uptime SLA`,
  },
];

export const ILL_FAQS: ServiceFaqItem[] = [
  {
    question: "Is there any data cap on a leased line?",
    answer:
      "No, plans are unlimited with no data capping. Amitel Internet Leased Lines come with completely unconstrained usage — no Fair Usage Policy (FUP), no daily thresholds, and no peak-hour speed throttling.",
  },
  {
    question: "What is the advantage of a leased line?",
    answer: `Leased lines offer dedicated 1:1 bandwidth that is available at all times without peak-hour slowdowns, symmetrical upload and download speeds, ultra-low network latency, jitter and packet loss, and a ${UPTIME_SLA} service up-time SLA backed by 24/7 support.`,
  },
  {
    question: "Why is a leased line better than broadband?",
    answer: `Retail broadband shares capacity among multiple local users (high contention) with restricted upload speeds and no uptime guarantee. An Internet Leased Line provides dedicated 1:1 bandwidth, 100% symmetrical upload and download speeds, a ${UPTIME_SLA} uptime SLA, and direct 24/7 access to engineering support.`,
  },
  {
    question: "Why are leased lines more expensive than broadband?",
    answer: `Unlike shared consumer broadband, a leased line reserves a dedicated fiber path exclusively for your business with guaranteed committed information rate on-net, symmetrical upload and download speeds, static IP options, and a ${UPTIME_SLA} uptime SLA with 24/7 support.`,
  },
  {
    question: "How long does installation take?",
    answer:
      "Within 3 days. Following feasibility verification, our team completes physical fiber delivery and activation within 3 days.",
  },
  {
    question: "Which bandwidth should I choose?",
    answer:
      "Choose based on employee count and usage: 10 Mbps suits 5 to 10 employees, 50 Mbps fits 25 to 50 employees, 100 Mbps is ideal for 50 to 100 employees, 200 Mbps supports 100 to 200 employees, and 1 Gbps+ serves 200+ employees and large campuses. We also support up to 10 Gbps.",
  },
];
