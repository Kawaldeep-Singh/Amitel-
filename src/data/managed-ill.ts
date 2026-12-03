export interface ZigZagBenefitItem {
  step: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface ManagedFeatureCardItem {
  title: string;
  description: string;
  iconName: "cpu" | "activity" | "headphones" | "cloud";
}

export interface ManagedComparisonRow {
  feature: string;
  unmanaged: string;
  managed: string;
}

export interface WifiAddonCardItem {
  title: string;
  description: string;
  iconName: "layout" | "barChart" | "users";
}

export interface ManagedFaqItem {
  question: string;
  answer: string;
}

export const MANAGED_ILL_HERO = {
  breadcrumbLabel: "Managed Internet Leased Line",
  eyebrow: "Managed Internet Leased Line",
  titlePrefix: "Focus on your business with",
  titleHighlight: "peace of mind.",
  titleSuffix: "",
  subtitle:
    "From initial setup to ongoing maintenance and support, Amitel manages your network requirements, allowing you to concentrate on other vital aspects of your business.",
  chips: ["Fixed Monthly Cost", "24/7 Service Desk", "Single Point of Contact"],
  image: "/images/services/managed-hero.jpg",
  imageAlt: "Amitel Managed Internet Leased Line enterprise operations desk",
  floatingBadge: "No upfront CAPEX",
  crossLinkLabel: "Just need a dedicated line?",
  crossLinkText: "Explore Internet Leased Line",
  crossLinkHref: "/internet-leased-line",
};

export const MANAGED_BENEFITS: ZigZagBenefitItem[] = [
  {
    step: "01",
    title: "Optimal Connectivity",
    description:
      "Unlock a new era of productivity and seamless connectivity for your business with our high performance fibre network. Embrace lightning-fast speeds and low latency, allowing you to upload, download, and collaborate with unprecedented efficiency.",
    image: "/images/services/managed-1.jpg",
    alt: "High performance fiber connectivity for offices",
  },
  {
    step: "02",
    title: "Central Management",
    description:
      "Our solution streamlines your network management and eliminates the administrative nightmare of coordinating between multiple vendors. Enterprise-grade service desk support is available 24/7 for end-to-end monitoring, performance, connectivity, outage notification, circuit trouble isolation, and quick resolution.",
    image: "/images/services/managed-2.jpg",
    alt: "Centralized 24/7 network monitoring and management",
  },
  {
    step: "03",
    title: "Cost-Effectiveness",
    description:
      "As a fully-managed service, we take care of everything at an affordable fixed monthly cost, thus no upfront CAPEX needs for new network equipment and constant training for your IT team.",
    image: "/images/services/managed-3.jpg",
    alt: "Cost-effective fixed monthly managed network model",
  },
  {
    step: "04",
    title: "Expert Support",
    description:
      "Immediate access to our dedicated team of experts with specialized skills to keep your network up and running. In addition, you can gain access to the latest technology, enabling you to level your playing field with enterprise-level organizations and drive business growth.",
    image: "/images/services/managed-4.jpg",
    alt: "Dedicated Amitel expert network engineering team",
  },
];

export const MANAGED_FEATURES: ManagedFeatureCardItem[] = [
  {
    title: "Quality Equipment",
    description:
      "Experience unmatched connectivity and performance driven by our fiber broadband network, alongside industry-grade 802 technology.",
    iconName: "cpu",
  },
  {
    title: "Real-time Monitoring",
    description:
      "Continuous, real-time monitoring to detect issues proactively and maintain uninterrupted connectivity.",
    iconName: "activity",
  },
  {
    title: "End-to-End Support",
    description:
      "Experience comprehensive support through a single point of contact, covering everything from project management to rapid troubleshooting and issue resolution.",
    iconName: "headphones",
  },
  {
    title: "Cloud Monitoring",
    description:
      "Utilize a centralized cloud dashboard for the easy remote oversight and configuration of your entire network infrastructure.",
    iconName: "cloud",
  },
];

export const MANAGED_COMPARISON: ManagedComparisonRow[] = [
  {
    feature: "Setup and installation",
    unmanaged: "You coordinate",
    managed: "End to end by Amitel",
  },
  {
    feature: "Network monitoring",
    unmanaged: "Your IT team",
    managed: "24/7 real-time monitoring",
  },
  {
    feature: "Equipment",
    unmanaged: "You buy and maintain",
    managed: "Included in the service",
  },
  {
    feature: "Support",
    unmanaged: "Multiple vendors",
    managed: "Single point of contact",
  },
  {
    feature: "Cost model",
    unmanaged: "Upfront CAPEX",
    managed: "Fixed monthly cost, no upfront CAPEX",
  },
  {
    feature: "Outage handling",
    unmanaged: "You raise tickets",
    managed: "Proactive notification and fast resolution",
  },
];

export const MANAGED_WIFI_ADDON = {
  eyebrow: "For Your Customers",
  title: "Are customers using your network as well?",
  subtitle:
    "Here's how Amitel Managed WiFi Services enhance the experience for both you and your customers.",
  image: "/images/services/managed-wifi.jpg",
  imageAlt: "Amitel Managed Office WiFi wireless infrastructure and dashboard",
  cards: [
    {
      title: "Customisable Landing Page",
      description:
        "Choose the content your customers encounter when they log in to your WiFi. Whether it's brief surveys, micro questionnaires, or your custom digital ads, design a unique experience that aligns with your business branding.",
      iconName: "layout",
    },
    {
      title: "Analytics Dashboard",
      description:
        "Gaining a deep insight into customer preferences and requirements is vital for any business aiming to distinguish itself. We streamline this process by presenting the data gathered from logins on a cloud-managed dashboard, providing you with easy access to valuable customer insights.",
      iconName: "barChart",
    },
    {
      title: "Customer Segmentation",
      description:
        "Choose to categorize your customers based on demographics, personality traits, usage behavior, or location. Harness the potential of customer data to tailor customer experiences, launch precise marketing campaigns, and ultimately propel business expansion.",
      iconName: "users",
    },
  ] as WifiAddonCardItem[],
};

export const MANAGED_ILL_FAQS: ManagedFaqItem[] = [
  {
    question: "What is a managed internet leased line?",
    answer:
      "A Managed Internet Leased Line is a fully managed connectivity service where Amitel handles everything from initial setup and project management to ongoing 24/7 monitoring, equipment, maintenance, and support so you can focus on your business.",
  },
  {
    question: "What is included in the fixed monthly cost?",
    answer:
      "The fixed monthly cost covers end-to-end network management, industry-grade network equipment, continuous 24/7 real-time and cloud monitoring, proactive outage notification, troubleshooting, and access to our dedicated team of experts without upfront CAPEX.",
  },
  {
    question: "Do I need to buy any network equipment?",
    answer:
      "No. With Amitel Managed Internet Leased Line, industry-grade network equipment is included in the fixed monthly service, so there is no upfront CAPEX required for new hardware or constant IT training.",
  },
  {
    question: "Who do I contact when there is an issue?",
    answer:
      "Amitel provides a single point of contact backed by a 24/7 enterprise service desk for circuit trouble isolation, outage notification, and fast issue resolution, eliminating the hassle of coordinating across multiple vendors.",
  },
  {
    // REVIEW: Verify exact firewall bundling phrasing with sales team; combined from homepage FAQ and Managed WiFi section
    question: "Can this be combined with managed Wi-Fi and a firewall?",
    answer:
      "Yes. Amitel Managed WiFi Services — featuring customisable landing pages, analytics dashboards, and customer segmentation — as well as Managed Firewall Services can be deployed alongside your Managed Internet Leased Line.",
  },
];
