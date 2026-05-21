// @ts-ignore
import lastMileMd from "@/content/projects/last-mile.md?raw";
// @ts-ignore
import gradelineMd from "@/content/projects/gradeline.md?raw";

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
    tagline: "Multi-API routing engine optimizing fragmented urban transportation data ecosystems.",
    description:
      "A multi-API routing engine that unifies fragmented urban mobility data—combining bike-sharing, transit, and mapping APIs into a single route optimization layer. Demonstrates systems thinking for complex data integration at scale.",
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
  {
    slug: "gradeline",
    title: "gradeline",
    tier: "featured",
    date: "2026",
    tagline:
      "Automating high-friction institutional workflows by translating manual overhead into a deterministic CLI engine.",
    description:
      "A deterministic CLI that removes operational friction from a legacy institutional grading workflow—translating manual Brightspace overhead into structured LLM calls, annotated PDFs, and audit-ready grade artifacts. Built with human-in-the-loop review for edge cases.",
    githubUrl: "https://github.com/walshkang/sda-grader",
    caseStudyMd: gradelineMd,
    tags: ["Python", "CLI", "Gemini", "PDF Annotation", "Brightspace", "Deterministic Workflows"],
    outcomes: [
      "Grades entire assignment batches in minutes with structured, schema-enforced Gemini calls.",
      "Produces annotated PDFs plus Brightspace-ready CSVs, diagnostics, and review queues for every run.",
      "Enforces a REVIEW_REQUIRED band when confidence drops, routing edge cases into a local review web app instead of silently assigning grades.",
    ],
  },
];

export const heroProjects = projects.filter((p) => p.tier === "hero");
export const featuredProjects = projects.filter((p) => p.tier === "featured");
export const experiments = projects.filter((p) => p.tier === "experiment");
