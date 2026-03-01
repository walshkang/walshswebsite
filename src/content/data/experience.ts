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
      "Pursuing MBA with focus on Strategy and Entrepreneurship. VP positions in the Stern Technology Association, Asian Business Society, and Arts, Culture & Cuisine Club.",
    tags: ["MBA", "Entrepreneurship", "Strategy"],
  },
  {
    role: "Spring GTM Intern",
    company: "Julius Education",
    logo: juliusLogo,
    date: "2025",
    description:
      "Led entire go-to-market strategy for an AI workforce development startup—defining customer segments, orchestrating outbound campaigns, and redesigning the website UX.",
    tags: ["GTM", "UX", "Startup"],
  },
  {
    role: "Product Strategy MBA Intern",
    company: "Fiserv",
    logo: fiservLogo,
    date: "2025",
    description:
      "Created a zero-to-one sales chatbot using GPT-o3 and GPT-4o that shipped to 250+ users and reduced sales cycle time by 20%. First experience bringing AI products from concept to production.",
    tags: ["Gen AI", "Product", "GPT-o3", "GPT-4o"],
  },
  {
    role: "Consultant",
    company: "Deloitte Consulting",
    logo: deloitteLogo,
    date: "2021 - 2024",
    description:
      "Four years advising on billion-dollar M&A deals and shaping go-to-market strategies. Learned to think strategically at scale—analyzing competitive landscapes, designing five-year roadmaps, and coordinating cross-functional teams. Co-led development of mixed reality collaboration software on Apple's VisionPro, working alongside developers and product managers to build tools for M&A practitioners.",
    tags: ["Strategy", "M&A", "GTM", "VisionPro", "XR", "Product"],
  },
];
