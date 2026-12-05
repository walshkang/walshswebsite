import nyuLogo from "@/assets/nyu-logo.png";
import deloitteLogo from "@/assets/deloitte-logo.png";
import fiservLogo from "@/assets/fiserv-logo.png";
import juliusLogo from "@/assets/julius-logo.png";

export interface Experience {
  company: string;
  role: string;
  logo: string;
  date: string;
  description: string;
  tags: string[];
}

export const experiences: Experience[] = [
  {
    role: "MBA Candidate",
    company: "New York University Stern School of Business",
    logo: nyuLogo,
    date: "2024 - 2026",
    description:
      "Pursuing MBA with focus on Strategy and Entrepreneurship. Currently leading as VP across the Stern Technology Association, Asian Business Society, and Arts, Culture & Cuisine Club—building the strategic foundation for enterprise GTM work.",
    tags: ["MBA", "Strategy", "Entrepreneurship"],
  },
  {
    role: "Spring GTM Intern",
    company: "Julius Education",
    logo: juliusLogo,
    date: "2025",
    description:
      "Designed the end-to-end go-to-market engine for an AI startup. Mapped institutional customer segments, engineered automated outbound pipeline systems, and optimized core website UX for high-intent B2B conversion.",
    tags: ["GTM", "Outbound Systems", "B2B Conversion"],
  },
  {
    role: "Product Strategy MBA Intern",
    company: "Fiserv",
    logo: fiservLogo,
    date: "2025",
    description:
      "Developed a zero-to-one conversational AI tool utilized to accelerate the enterprise sales cycle—shipped to 250+ users and reduced sales cycle time by ~20%. Spearheaded technical architecture using advanced LLM models while aligning product output with B2B sales-enablement requirements.",
    tags: ["Gen AI", "Sales Enablement", "Enterprise Adoption"],
  },
  {
    role: "Consultant",
    company: "Deloitte Consulting",
    logo: deloitteLogo,
    date: "2021 - 2024",
    description:
      "Advised on large-scale M&A transactions and designed multi-year go-to-market strategies. Specialized in analyzing complex competitive landscapes, mapping enterprise market dynamics, and orchestrating cross-functional product-readiness playbooks. Co-led mixed reality collaboration software on Apple's VisionPro for M&A practitioners.",
    tags: ["Strategy", "M&A", "GTM", "VisionPro", "Product Readiness"],
  },
];
