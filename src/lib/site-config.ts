// Centralized site configuration.
// Per directive §5 / §30: every WhatsApp CTA on the site should pull its
// number and message from here — nothing is hardcoded page-by-page.

export const siteConfig = {
  name: "KIA–Start Up Consult",
  legalName: "KIA–Start Up Consult Ltd",
  tagline: "Practical Business Architecture & Investment Advisory",
  heroHeadline: "Practical Business Architecture & Investment Advisory for Ghana and Africa.",
  url: "https://www.kiastartupconsult.com",
  phone: "+233 24 133 2246",
  phoneIntl: "+44 7859 215186",
  whatsappNumber: "233241332246", // digits only, no + or spaces, for wa.me links
  email: "info@kiastartupconsult.com",
  address: "Ajumako, Opposite Hope For Future Generation, Ghana",
  logoImage: "/images/kia-logo.jpg",
  ceoProfileUrl: "https://isaac.kiastartupconsult.com/",
  social: {
    linkedin: "https://www.linkedin.com/company/kia-startup/",
    x: "https://x.com/kiastartup",
    instagram: "https://www.instagram.com/kia_consult/",
    facebook: "https://web.facebook.com/kiastartupconsult/",
    ceoProfile: "https://isaac.kiastartupconsult.com/",
  },
};

/**
 * Every WhatsApp entry point on the site should be built from one of these
 * message templates rather than a hand-typed string, so copy stays
 * consistent and editable from one place.
 */
export const whatsappMessages = {
  general: "Hello KIA–Start Up Consult, I would like to learn more about your services.",
  sme: "Hello KIA–Start Up Consult, I would like support to grow and modernize my business.",
  funding: "Hello KIA–Start Up Consult, I would like to explore investment/funding readiness support.",
  startup: "Hello KIA–Start Up Consult, I would like support developing my business idea.",
  partnership: "Hello KIA–Start Up Consult, I would like to discuss a potential partnership.",
  institutional: "Hello KIA–Start Up Consult, I would like to discuss an institutional project.",
  digital: "Hello KIA–Start Up Consult, I would like to explore Digital & Technology Transformation support.",
  sector: "Hello KIA–Start Up Consult, I would like to discuss Sector-Specific Advisory support.",
  ecosystem: "Hello KIA–Start Up Consult, I would like to discuss Ecosystem Development & Institutional Support.",
  chatbotChoice: (category: string, name?: string, business?: string, details?: string) => {
    let msg = `Hello KIA–Start Up Consult, I am interested in ${category}.`;
    if (name) msg += ` My name is ${name}.`;
    if (business) msg += ` My business/organization is ${business}.`;
    if (details) msg += ` Need: ${details}`;
    return msg;
  },
  article: (title: string) =>
    `I just read "${title}" and would like to discuss this topic with KIA.`,
  platform: (platformName: string) =>
    `Hello KIA, I am interested in ${platformName}. I would like to learn how this could support my business or organization.`,
  contactForm: (name: string, topic: string) =>
    `Hello KIA, my name is ${name}. I submitted an enquiry about "${topic}" on your website and would like to continue the conversation here.`,
  businessRegistration: (profile: string, serviceType: string, name?: string, businessName?: string) =>
    `Hello KIA–Start Up Consult, I would like assistance with ${serviceType} in Ghana. Profile: ${profile}.${name ? ` My name is ${name}.` : ""}${businessName ? ` Business/Proposed Name: ${businessName}.` : ""} Please guide me on process, requirements, and fees.`,
} as const;

export type WhatsappMessageKey = keyof typeof whatsappMessages;

/** Builds a wa.me deep link with a pre-filled, URL-encoded message. */
export function buildWhatsAppLink(message: string, number: string = siteConfig.whatsappNumber) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const navigation = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Business Registration & Filing (ORC)", href: "/services/business-registration-ghana" },
      { label: "Enterprise Creation & Venture Development", href: "/services/enterprise-creation" },
      { label: "SME Growth & Competitiveness Advisory", href: "/services/sme-growth" },
      { label: "Capital & Financial Advisory", href: "/services/capital-advisory" },
      { label: "Digital & Technology Transformation", href: "/services/digital-transformation" },
      { label: "Sector-Specific Advisory", href: "/services/sector-advisory" },
      { label: "Ecosystem Development & Institutional Support", href: "/services/ecosystem-development" },
    ],
  },
  {
    label: "Platforms",
    href: "/platforms",
    children: [
      { label: "HopeFusion Africa™ (Capital & Enterprise)", href: "/platforms/hopefusion-africa" },
      { label: "Adwuma Enterprise Pipeline™ (Youth-to-Business)", href: "/platforms/adwuma-enterprise-pipeline" },
      { label: "Nkabom Business Advance™ (SME Modernization)", href: "/platforms/nkabom-business-advance" },
      { label: "Nuru Women Enterprise™ (Female Founders)", href: "/platforms/nuru-women-enterprise" },
      { label: "Asase Green Enterprise™ (Climate & Agribusiness)", href: "/platforms/asase-green-enterprise" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export interface Service {
  id: string;
  number: string;
  title: string;
  problem: string;
  approach: string[];
  outcome: string;
  ctaMessage: string;
  image?: string;
}

export const services: Service[] = [
  {
    id: "enterprise-creation",
    number: "01",
    title: "Enterprise Creation & Venture Development",
    problem: "Entrepreneurs have ideas but lack a structured path from concept to a launch-ready, investable business.",
    approach: [
      "Idea validation & feasibility analysis",
      "Business model design",
      "Market research & competitive analysis",
      "Business plan development",
      "Go-to-market & launch strategy",
      "Product-market fit testing",
      "Branding & positioning strategy",
      "Sales strategy development",
    ],
    outcome: "Launch-ready, investment-ready, and market-aligned enterprises.",
    ctaMessage: whatsappMessages.startup,
    image: "/images/gdiw-keynote-podium.jpg",
  },
  {
    id: "sme-growth",
    number: "02",
    title: "SME Growth & Competitiveness Advisory",
    problem: "Existing businesses plateau — operations are inefficient, markets are untapped, governance is informal.",
    approach: [
      "Strategic planning & business restructuring",
      "Operational efficiency improvement",
      "Market expansion & export readiness",
      "Financial performance optimization",
      "Informal-to-formal transition support",
      "Value chain integration",
      "Corporate governance advisory",
    ],
    outcome: "Higher productivity, stronger revenue growth, and improved sustainability.",
    ctaMessage: whatsappMessages.sme,
    image: "/images/mentorship-consulting.jpg",
  },
  {
    id: "capital-advisory",
    number: "03",
    title: "Capital & Financial Advisory",
    problem: "Enterprises are not financially structured enough to attract capital, or don't know where to find it.",
    approach: [
      "Accounting systems setup & advisory",
      "Financial modeling & forecasting",
      "Tax compliance & structuring support",
      "Investment readiness preparation",
      "Pitch deck development",
      "Capital raise strategy",
      "Investor matchmaking (via HopeFusion Africa™)",
      "Grant advisory & blended finance structuring",
    ],
    outcome: "Improved financial management and successful access to capital.",
    ctaMessage: whatsappMessages.funding,
    image: "/images/undp-partnership-meeting.jpg",
  },
  {
    id: "digital-transformation",
    number: "04",
    title: "Digital & Technology Transformation",
    problem: "Enterprises are held back by manual, disconnected systems and low technology adoption.",
    approach: [
      "Digital transformation strategy",
      "Business automation systems",
      "Software development advisory",
      "Cybersecurity advisory",
      "AI integration readiness",
      "Data analytics systems",
      "Enterprise technology implementation",
    ],
    outcome: "Increased efficiency, reduced operational costs, and improved competitiveness.",
    ctaMessage: whatsappMessages.digital,
    image: "/images/aetf-ai-panel-discussion.jpg",
  },
  {
    id: "sector-advisory",
    number: "05",
    title: "Sector-Specific Advisory & Economic Development",
    problem: "High-impact sectors — agriculture, real estate, tourism — need advisory tailored to their specific dynamics.",
    approach: [
      "Agritech & Agribusiness Advisory",
      "Real Estate & Infrastructure Advisory",
      "Travel & Tourism Advisory",
    ],
    outcome: "Structured sector growth aligned with national economic priorities.",
    ctaMessage: whatsappMessages.sector,
    image: "/images/executive-panel-discussion.jpg",
  },
  {
    id: "ecosystem-development",
    number: "06",
    title: "Ecosystem Development & Institutional Support",
    problem: "Individual businesses succeed in isolation while the surrounding ecosystem stays uncoordinated.",
    approach: [
      "Mentorship program design & pairing",
      "Training programs & executive workshops",
      "Incubation & acceleration program design",
      "Investor & stakeholder networking platforms",
      "Startup showcase events & ecosystem summits",
      "University & TVET enterprise transition systems",
    ],
    outcome: "Stronger entrepreneurship ecosystems and coordinated economic growth.",
    ctaMessage: whatsappMessages.ecosystem,
    image: "/images/aetf-ai-conference-stage.jpg",
  },
];

export interface Platform {
  id: string;
  name: string;
  tagline: string;
  problem: string;
  targets: { value: string; label: string }[];
  impactFocus: string;
  image?: string;
}

export const platforms: Platform[] = [
  {
    id: "hopefusion-africa",
    name: "HopeFusion Africa™",
    tagline: "Capital & Enterprise Growth Platform",
    problem: "Startups and SMEs struggle to access structured capital and scale beyond the survival stage.",
    targets: [
      { value: "USD 150M", label: "capital mobilized" },
      { value: "1,200", label: "businesses funded" },
      { value: "45,000", label: "jobs supported" },
      { value: "70%", label: "3-year survival rate" },
    ],
    impactFocus: "Stronger private sector. More investment-ready businesses. Measurable job creation.",
    image: "/images/young-entrepreneur.jpg",
  },
  {
    id: "adwuma-enterprise-pipeline",
    name: "Adwuma Enterprise Pipeline™",
    tagline: "Youth-to-Business Pathway",
    problem: "Young people complete school or training but struggle to convert skills into income.",
    targets: [
      { value: "25,000", label: "youth trained" },
      { value: "8,000", label: "youth-led businesses launched" },
      { value: "18,000", label: "jobs created" },
      { value: "45%", label: "female participation" },
    ],
    impactFocus: "Reduced youth unemployment. Increased entrepreneurship. Stronger digital economy participation.",
    image: "/images/workshop-youth-engagement.jpg",
  },
  {
    id: "nkabom-business-advance",
    name: "Nkabom Business Advance™",
    tagline: "SME Productivity & Market Expansion Program",
    problem: "Many SMEs operate below capacity due to low productivity, weak systems, and limited market access.",
    targets: [
      { value: "6,000", label: "SMEs modernized" },
      { value: "30%", label: "avg. productivity increase" },
      { value: "25%", label: "avg. revenue growth" },
      { value: "12,000", label: "jobs strengthened or sustained" },
    ],
    impactFocus: "Stronger SMEs. Higher productivity. Increased competitiveness.",
    image: "/images/mentorship-consulting.jpg",
  },
  {
    id: "nuru-women-enterprise",
    name: "Nuru Women Enterprise™",
    tagline: "Women-Led Business Growth & Finance Program",
    problem: "Female entrepreneurs face limited access to capital, structured support, and scaling opportunities.",
    targets: [
      { value: "4,000", label: "women-led businesses supported" },
      { value: "USD 25M", label: "mobilized for women entrepreneurs" },
      { value: "9,000", label: "jobs created" },
      { value: "40%", label: "avg. revenue growth (growth-stage)" },
    ],
    impactFocus: "Increased female economic participation. Stronger women-owned businesses. Inclusive growth.",
    image: "/images/workshop-speaker-audience.jpg",
  },
  {
    id: "asase-green-enterprise",
    name: "Asase Green Enterprise™",
    tagline: "Climate & Sustainable Business Program",
    problem: "Businesses face rising climate risks and low adoption of sustainable practices.",
    targets: [
      { value: "2,500", label: "green businesses launched" },
      { value: "5,000", label: "SMEs transitioned to energy-efficient models" },
      { value: "28,000", label: "green jobs created" },
      { value: "220,000", label: "tCO₂e emissions reduced" },
    ],
    impactFocus: "Climate resilience. Green jobs. Measurable environmental impact.",
    image: "/images/undp-partnership-meeting.jpg",
  },
];

export const nationalImpactTargets = [
  { value: "50,000+", label: "Enterprises supported or launched" },
  { value: "112,000+", label: "Jobs created or strengthened" },
  { value: "$255M", label: "Capital mobilized" },
  { value: "45%", label: "Female participation" },
  { value: "30%", label: "Avg. SME productivity growth" },
  { value: "220,000 tCO₂e", label: "Emissions reduced" },
];

export const economicArchitectureLayers = [
  {
    key: "policy",
    label: "Policy",
    subtitle: "National Frameworks & Agenda 2063",
    description: "National development policies, African Union Agenda 2063 priorities, and international donor agendas translated into actionable, local enterprise programs.",
  },
  {
    key: "skills",
    label: "Skills",
    subtitle: "Vocational & Digital Competence",
    description: "Equipping young people, women, and technical graduates through practical vocational and digital capabilities that match current market demand.",
  },
  {
    key: "enterprise",
    label: "Enterprise",
    subtitle: "Structured Business Vehicles",
    description: "Transforming unformalized concepts and subsistence activities into structured, legal, governance-sound, and bankable enterprise entities.",
  },
  {
    key: "capital",
    label: "Capital",
    subtitle: "Blended Finance & HopeFusion",
    description: "Connecting verified investment-ready businesses with angel networks, commercial banks, impact investors, and blended finance facilities.",
  },
  {
    key: "technology",
    label: "Technology",
    subtitle: "Digitalization & Applied AI",
    description: "Deploying enterprise software, automated inventory/accounting tools, and pragmatic AI to eliminate operational friction and scale productivity.",
  },
  {
    key: "markets",
    label: "Markets",
    subtitle: "AfCFTA & Value Chains",
    description: "Integrating SMEs into domestic corporate value chains, regional export pathways, and continental AfCFTA market corridors.",
  },
  {
    key: "growth",
    label: "Jobs + Sustainable Growth",
    subtitle: "Measurable Economic Outcomes",
    description: "Delivering durable, dignified employment, increased household incomes, formal tax contributions, and measurable climate resilience.",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  category: "General" | "Startups" | "SMEs" | "Capital" | "Partnership";
}

export const faqItems: FaqItem[] = [
  {
    question: "What does KIA–Start Up Consult actually help businesses with?",
    answer:
      "We help founders, SMEs, foreign investors, and institutions build compliant, bankable businesses in Ghana and across West Africa. Our day-to-day work covers company incorporation (ORC Act 992), GIPA registration and Act 1173 foreign investment setup, financial modeling, operational restructuring, digital tools, and investment-readiness preparation.",
    category: "General",
  },
  {
    question: "Who do you typically work with?",
    answer:
      "We serve three practical client groups: (1) local entrepreneurs and SMEs moving from informal trading to structured, bankable governance; (2) foreign investors and diaspora founders entering Ghana under Act 992 and GIPA Act 1173; and (3) universities, ministries, and development partners designing youth employment and enterprise programs.",
    category: "General",
  },
  {
    question: "Can KIA help register a business or foreign company in Ghana remotely?",
    answer:
      "Yes. Through our Business Registration & Regulatory Advisory practice, we manage end-to-end ORC filings (Sole Proprietorships, Private and Public Limited Companies, Companies Limited by Guarantee, and director/secretary amendments) alongside post-incorporation GIPA, GRA tax, and local Business Operating Permit coordination—without requiring you to stand in registry queues.",
    category: "Startups",
  },
  {
    question: "How do you help existing Ghanaian SMEs become bankable?",
    answer:
      "Through Nkabom Business Advance™, we help established small and medium businesses separate personal finances from company accounts, clean up bookkeeping and statutory filings, adopt practical software, and strengthen governance so commercial banks and investors can actually underwrite them.",
    category: "SMEs",
  },
  {
    question: "Does KIA–Start Up Consult lend money or invest directly?",
    answer:
      "No—we are not a bank or direct lender. Through HopeFusion Africa™, we handle the critical preparation work that unlocks financing: cleaning financial records, building realistic cash-flow models, preparing due diligence data rooms, and connecting qualified enterprises with commercial lenders, angel syndicates, and blended finance partners.",
    category: "Capital",
  },
  {
    question: "What is The Investment Environment Test?",
    answer:
      "It is our flagship public policy and investigative series examining how Ghana's corporate and investment laws—including the Companies Act, 2019 (Act 992) and the GIPA Act, 2026 (Act 1173)—actually work in practice for entrepreneurs and investors on the ground.",
    category: "Partnership",
  },
  {
    question: "How can institutions or development agencies collaborate with KIA?",
    answer:
      "We partner with ministries, TVET institutions, foundations, and multilateral agencies on enterprise formalization clinics, youth-to-business pipelines, and policy research. Use our Contact page or reach out directly via WhatsApp to schedule a briefing with Isaac Agya Koomson.",
    category: "Partnership",
  },
  {
    question: "What is the fastest way to speak with the KIA advisory team?",
    answer:
      "Message us directly on WhatsApp using any consultation button on this site, or submit a formal enquiry on our Contact page with your business stage and objectives.",
    category: "General",
  },
];
