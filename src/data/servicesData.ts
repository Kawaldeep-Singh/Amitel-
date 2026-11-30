export interface ServiceDetail {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  sla: string;
  speedRange: string;
  keyFeatures: string[];
  benefits: { title: string; desc: string }[];
  useCases: string[];
  technicalSpecs: { label: string; value: string }[];
  icon: string;
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: "internet-leased-line",
    slug: "internet-leased-line",
    title: "Internet Leased Line (ILL)",
    shortDesc: "Dedicated 1:1 symmetrical bandwidth with zero contention ratio, guaranteed 99.5% uptime SLA and static IP pool.",
    tagline: "Uncompromised High-Speed Connectivity for Enterprises",
    heroHeadline: "Dedicated 1:1 Pure Symmetrical Internet Leased Line",
    heroSubheadline: "Say goodbye to shared broadband. Experience unshared enterprise-grade fiber bandwidth with guaranteed 99.5% uptime SLA, ultra-low latency, and round-the-clock proactive monitoring.",
    sla: "99.5% Guaranteed Uptime",
    speedRange: "10 Mbps to 10 Gbps",
    keyFeatures: [
      "1:1 Pure Symmetric Upload & Download Speeds",
      "Zero Contention (100% dedicated, unshared bandwidth)",
      "Industry Leading 99.5% SLA with < 4hr MTTR",
      "Static IPv4 / IPv6 Pool Allocation",
      "Direct Peering with Major CDNs, Cloud & IXPs (NIXI)",
      "Dual-Path Ring Fiber Redundancy",
      "Proactive 24/7/365 NOC Surveillance & Ticketing",
      "Burstable Bandwidth Options on Demand"
    ],
    benefits: [
      {
        title: "Guaranteed Zero Contention",
        desc: "Unlike standard broadband where bandwidth is shared among hundreds of neighbors, our Leased Line gives your business an exclusive dedicated fiber pipe."
      },
      {
        title: "Symmetric Speeds for Heavy Workloads",
        desc: "Enjoy equal upload and download speeds, crucial for video conferencing, VoIP call centers, cloud backups, and ERP/CRM sync."
      },
      {
        title: "Direct Cloud & Exchange Peering",
        desc: "Ultra-low latency to AWS, Microsoft Azure, Google Cloud, and major Indian Internet Exchange Points (NIXI, Extreme IX)."
      },
      {
        title: "Financial SLA Backed",
        desc: "Service level guarantees backed by SLA credits, with dedicated Enterprise Account Manager and priority escalation."
      }
    ],
    useCases: [
      "IT / ITeS & Software Development Companies",
      "BPO / KPO & 24/7 Voice Call Centers",
      "Corporate Head Offices & BFSI / FinTech",
      "Manufacturing Units & ERP Connected Warehouses",
      "Hospitals, Healthcare & Diagnostic Chains",
      "Media, Animation & 4K Live Broadcast Studios"
    ],
    technicalSpecs: [
      { label: "Contention Ratio", value: "1:1 (Pure Dedicated)" },
      { label: "Uptime SLA", value: "99.5% with financial credit backed" },
      { label: "Mean Time to Resolve (MTTR)", value: "< 4 Hours" },
      { label: "Bandwidth Availability", value: "10 Mbps up to 10 Gbps" },
      { label: "Last Mile Media", value: "End-to-End Fiber Optic Ring" },
      { label: "IP Addressing", value: "Multiple Public Static IPs (/29, /28)" },
      { label: "Network Monitoring", value: "24/7 Proactive SNMP/ICMP NOC" },
      { label: "Latency Guarantee", value: "< 15ms intra-city, < 40ms pan-India" }
    ],
    icon: "Network"
  },
  {
    id: "managed-internet-leased-line",
    slug: "managed-internet-leased-line",
    title: "Managed Internet Leased Line",
    shortDesc: "End-to-end managed connectivity including enterprise router hardware, dual-ISP failover, and proactive performance management.",
    tagline: "Total Peace of Mind with Zero Hardware CAPEX",
    heroHeadline: "Fully Managed Internet Leased Line for Hassle-Free Business",
    heroSubheadline: "Eliminate IT headaches. Amitel provides enterprise router hardware, dual-ISP automatic failover, real-time traffic analytics, and complete lifecycle management with zero capital expenditure.",
    sla: "99.9% High Availability with Dual-Link",
    speedRange: "Customized to Enterprise Needs",
    keyFeatures: [
      "Enterprise Router Hardware Included (Zero CAPEX)",
      "Multi-WAN Automatic Failover & Load Balancing",
      "End-to-End Monitoring from Cloud Dashboard",
      "Real-time Traffic & Bandwidth Utilization Graphs",
      "Automated Health Checks & Incident Ticketing",
      "Single Point of Contact for Multiple ISP Vendors",
      "Quality of Service (QoS) & Application Prioritization",
      "Dedicated Technical Account Manager"
    ],
    benefits: [
      {
        title: "Zero Capital Expenditure (CAPEX)",
        desc: "No need to invest heavy upfront budgets in enterprise core routers, firewalls, and monitoring tools. Everything is bundled into a predictable monthly subscription."
      },
      {
        title: "Auto-Failover Redundancy",
        desc: "Seamless sub-second failover between primary fiber and backup links ensures your office operations never freeze."
      },
      {
        title: "Free Up Your Internal IT Team",
        desc: "Your internal IT staff can focus on core business applications while Amitel's certified network engineers handle routing, BGP, latency, and uptime."
      },
      {
        title: "Custom Quality of Service (QoS)",
        desc: "Prioritize critical business traffic like Zoom/Teams calls and ERP databases over general internet browsing."
      }
    ],
    useCases: [
      "Enterprises with Multi-Branch Offices in NCR",
      "Organizations without Dedicated Network Admin Staff",
      "Mission-Critical E-Commerce & Financial Operations",
      "Co-working Spaces & High-Density Workspaces"
    ],
    technicalSpecs: [
      { label: "Hardware Model", value: "Managed Enterprise Router Included" },
      { label: "Failover Type", value: "Sub-second Active-Passive / Active-Active" },
      { label: "Reporting", value: "Monthly Performance & Uptime Audit Reports" },
      { label: "QoS Policy", value: "Application-aware Bandwidth Reservation" },
      { label: "Support Tier", value: "Dedicated L3 Network Engineer Escapes" },
      { label: "Contract Model", value: "Flexible Monthly / Annual Managed OPEX" }
    ],
    icon: "Cpu"
  },
  {
    id: "managed-office-wifi",
    slug: "managed-office-wifi",
    title: "Managed Office Wi-Fi",
    shortDesc: "Enterprise Wi-Fi 6 wireless networks with cloud management, custom captive portals, guest access, and zero dead zones.",
    tagline: "High-Density, High-Speed Wireless Coverage Across Every Corner",
    heroHeadline: "Enterprise Managed Wi-Fi with Cloud Controller & Zero Dead Zones",
    heroSubheadline: "Power your hybrid workforce with gigabit Wi-Fi 6 infrastructure. Secure 802.1X employee authentication, branded guest captive portal with OTP, and seamless roaming without dropped calls.",
    sla: "99.9% Wireless Uptime",
    speedRange: "Up to 9.6 Gbps Wi-Fi 6 Capacity",
    keyFeatures: [
      "Wi-Fi 6 (802.11ax) Access Points with High Concurrency",
      "Cloud Managed Central Dashboard for All Floors",
      "Custom Branded Captive Portal with SMS OTP for Visitors",
      "WPA3 Enterprise & 802.1X RADIUS Authentication",
      "AI-Powered RF Optimization & Auto-Channel Switching",
      "Seamless Layer-3 Roaming Across Entire Campus",
      "Bandwidth Throttling & Usage Limiting per User/Role",
      "Complete On-Site RF Heatmap & Radio Survey"
    ],
    benefits: [
      {
        title: "Zero Dead Zones Guarantee",
        desc: "Our RF engineers perform comprehensive physical heatmapping to position APs strategically, eliminating dead spots in meeting rooms, basements, and lounges."
      },
      {
        title: "High Client Density Handling",
        desc: "Engineered to handle 100+ active devices per access point without throttling or overheating, ideal for laptop + smartphone + tablet environments."
      },
      {
        title: "Compliant & Secure Guest Wi-Fi",
        desc: "Isolated guest network with TRAI/DoT compliant SMS OTP verification prevents unauthorized network access and legal liabilities."
      },
      {
        title: "Cloud Controller Flexibility",
        desc: "Manage multiple floors or remote branches from a single unified pane of glass with instant firmware updates and alert triggers."
      }
    ],
    useCases: [
      "Modern Corporate Offices & Tech Hubs",
      "Co-working Spaces & Incubators",
      "Hotels, Cafes & Executive Boardrooms",
      "Educational Institutions & Training Centers",
      "Retail Showrooms & Warehouse Facilities"
    ],
    technicalSpecs: [
      { label: "Wireless Standard", value: "Wi-Fi 6 (802.11ax) / Wi-Fi 6E" },
      { label: "Concurrent Devices", value: "Up to 250+ clients per Access Point" },
      { label: "Security Protocol", value: "WPA3-Enterprise, 802.1X, Rogue AP Detection" },
      { label: "Guest Management", value: "SMS OTP, Social Login, Custom Branding" },
      { label: "Roaming", value: "Fast BSS Transition (802.11k/r/v)" },
      { label: "Deployment", value: "Indoor, Outdoor & Harsh Environment APs" }
    ],
    icon: "Wifi"
  },
  {
    id: "office-network-solution",
    slug: "office-network-solution",
    title: "Office Network Solutions",
    shortDesc: "End-to-end IT infrastructure: Structured cabling (Cat6/Fiber), server racks, patch panels, managed switches, and VLAN segmentation.",
    tagline: "Solid Physical & Logical Infrastructure for Modern Workplaces",
    heroHeadline: "Complete Office LAN & Structured Network Infrastructure",
    heroSubheadline: "From server room architecture to workstation drop points. We plan, cable, terminate, test, and manage robust enterprise local area networks that scale as you grow.",
    sla: "Certified 25-Year Performance Cabling",
    speedRange: "1 Gbps to 100 Gbps Backbone",
    keyFeatures: [
      "Structured Cat6 / Cat6A & 10G OM3/OM4 Fiber Cabling",
      "Server Room & Datacenter Rack Setup with Cable Dressing",
      "Layer 2 & Layer 3 Managed Core / Edge Switch Deployments",
      "VLAN Segmentation for Voice, Data, CCTV & Guests",
      "Fluke Testing & Certification for Every Drop Point",
      "Patch Panel Labeling & Documentation Mapping",
      "Power over Ethernet (PoE / PoE+) for APs & IP Phones",
      "Uninterrupted Power Supply (UPS) Power Protection"
    ],
    benefits: [
      {
        title: "Fluke Certified Reliability",
        desc: "Every copper and fiber drop is tested with industry-standard Fluke analyzers to verify zero packet loss, correct pinouts, and full gigabit throughput."
      },
      {
        title: "Clean & Maintainable Cable Management",
        desc: "Neatly dressed racks, color-coded patch cords, and systematic port labeling prevent messy tangles and reduce troubleshooting time from hours to seconds."
      },
      {
        title: "Optimized Network Segmentation (VLANs)",
        desc: "Separate mission-critical servers, VoIP phones, employee computers, and security cameras into isolated VLANs for better performance and security."
      },
      {
        title: "Future-Proof Scalability",
        desc: "Designed with expansion margins so you can easily add workstations, meeting room screens, and IoT devices without rewriting infrastructure."
      }
    ],
    useCases: [
      "New Office Buildouts & Fit-outs in NCR",
      "Office Relocation & Infrastructure Migration",
      "Server Room Revamp & Rack Cable Cleanups",
      "High-Definition CCTV & IP Surveillance Backbones",
      "Multi-Floor Enterprise Headquarters"
    ],
    technicalSpecs: [
      { label: "Cabling Standards", value: "TIA/EIA-568-C.2, ISO/IEC 11801" },
      { label: "Media Types", value: "Cat6 UTP, Cat6A STP, Single-Mode & Multi-Mode Fiber" },
      { label: "Switching Architecture", value: "L2+ / L3 Managed, PoE+ (802.3at)" },
      { label: "Rack Specifications", value: "Floor Standing (24U, 32U, 42U) & Wall Mount" },
      { label: "Testing Standard", value: "100% Channel Tested via Fluke DTX/DSX" },
      { label: "Warranty", value: "25-Year Manufacturer System Warranty Available" }
    ],
    icon: "Server"
  },
  {
    id: "security-solution",
    slug: "security-solution",
    title: "Security Solutions (Firewall & SD-WAN)",
    shortDesc: "Next-Gen Firewall (NGFW) defense, Deep Packet Inspection, SD-WAN branch interconnectivity, and secure remote VPN access.",
    tagline: "Fortify Your Corporate Perimeter Against Cyber Threats",
    heroHeadline: "Next-Gen Firewall & Enterprise SD-WAN Network Security",
    heroSubheadline: "Protect your proprietary business data, prevent ransomware outbreaks, and connect distributed branch offices securely with unified threat management and SD-WAN intelligence.",
    sla: "Zero-Day Threat Defense",
    speedRange: "Multi-Gigabit Threat Inspection",
    keyFeatures: [
      "Next-Gen Firewall (NGFW) Hardware & Cloud Setup",
      "Intrusion Prevention System (IPS) & Deep Packet Inspection",
      "Enterprise SD-WAN for Multi-Branch Interconnection",
      "Site-to-Site IPsec VPN & Secure SSL Client VPN for Remote Staff",
      "Web Content Filtering & Application Access Control",
      "Gateway Antivirus, Anti-Spyware & Anti-Ransomware",
      "Bandwidth Policing & Social Media / Video Limiting",
      "Real-time Threat Intelligence & Security Audit Logs"
    ],
    benefits: [
      {
        title: "Total Perimeter Protection",
        desc: "Block malicious payloads, phishing attempts, and ransomware before they penetrate your internal office network."
      },
      {
        title: "Intelligent SD-WAN Cost Savings",
        desc: "Replace expensive legacy MPLS lines with intelligent SD-WAN that combines broadband and leased lines with dynamic path steering."
      },
      {
        title: "Secure Hybrid & Remote Work",
        desc: "Provide work-from-home employees with encrypted SSL-VPN tunnels and multi-factor authentication (MFA) to access internal office databases safely."
      },
      {
        title: "Employee Productivity Optimization",
        desc: "Filter non-work categories (gambling, adult content, bandwidth-hogging torrents/streaming) to ensure bandwidth is reserved for business productivity."
      }
    ],
    useCases: [
      "Financial Firms, Stock Brokers & CA Offices",
      "Healthcare Organizations Handling Sensitive Patient Data",
      "Multi-Location Businesses needing Secure Branch Linking",
      "Enterprises Migrating Applications to Cloud (AWS/Azure)",
      "Companies with Hybrid Remote / In-Office Workforces"
    ],
    technicalSpecs: [
      { label: "Firewall Platforms", value: "Fortinet FortiGate, Sophos XGS, SonicWall, Cisco Meraki" },
      { label: "Inspection Type", value: "SSL/TLS Deep Packet Inspection (DPI)" },
      { label: "SD-WAN Capabilities", value: "Dynamic Path Selection, Application Steering, FEC" },
      { label: "VPN Support", value: "IPsec Site-to-Site, OpenVPN, WireGuard, SSL-VPN" },
      { label: "Threat Updates", value: "Automated Continuous Cloud Intelligence Signatures" },
      { label: "Compliance Alignment", value: "ISO 27001, SOC2, HIPAA, RBI Cybersecurity Framework" }
    ],
    icon: "ShieldCheck"
  }
];

export const DELHI_NCR_LOCATIONS = [
  {
    city: "Noida",
    hubs: ["Sector 62", "Sector 63", "Sector 18", "Sector 135", "Sector 142", "Noida Expressway", "Sector 10 & 8"]
  },
  {
    city: "Greater Noida",
    hubs: ["Knowledge Park I, II, III", "Pari Chowk", "Ecotech", "Surajpur Industrial Area"]
  },
  {
    city: "Delhi",
    hubs: ["Okhla Industrial Area (Phases 1, 2, 3)", "Connaught Place", "Mohan Cooperative", "Nehru Place", "Netaji Subhash Place", "Naraina", "Bhikaji Cama Place"]
  },
  {
    city: "Gurugram (Gurgaon)",
    hubs: ["Cyber City / Cyber Hub", "Udyog Vihar (Phases 1-5)", "Golf Course Road", "Sohna Road", "Manesar Industrial Area"]
  },
  {
    city: "Faridabad & Ghaziabad",
    hubs: ["Faridabad Industrial Area", "Sahibabad", "Vasundhara", "Rajnagar Extension", "Loni"]
  }
];

