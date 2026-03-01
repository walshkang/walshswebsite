// @ts-ignore
import lastMileMd from "@/content/projects/last-mile.md?raw";

export type ProjectTier = "hero" | "featured" | "experiment";

export interface Project {
  slug: string;
  title: string;
  tier: ProjectTier;
  date: string;
  tagline: string;
  description: string;
  coverImage?: string;
  videoUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  caseStudyMd?: string;
  tags: string[];
  outcomes?: string[];
}

export const projects: Project[] = [
  {
    slug: "last-mile",
    title: "last mile",
    tier: "hero",
    date: "2024",
    tagline: "Intelligent route planning that replaces walking with Citi Bike, reducing total trip time.",
    description:
      "An intelligent route planning tool that optimizes urban commutes by combining bike-sharing services with public transit. Calculates time-efficient routes that replace walking segments with Citi Bike rides.",
    videoUrl: "https://www.youtube.com/embed/n3zf-NORBD4",
    liveUrl: "/demo/transit-spoke",
    githubUrl: "https://github.com/walshkang/transit-spoke-navigator",
    caseStudyMd: lastMileMd,
    tags: ["React", "TypeScript", "Google Maps API", "Vite", "Tailwind CSS", "GBFS Integration"],
    outcomes: [
      "Saves 20+ minutes per commute by substituting walking with Citi Bike segments",
      "Real-time station availability via GBFS integration",
      "Natural language destination search powered by AI",
    ],
  },
];

export const heroProjects = projects.filter((p) => p.tier === "hero");
export const featuredProjects = projects.filter((p) => p.tier === "featured");
export const experiments = projects.filter((p) => p.tier === "experiment");
