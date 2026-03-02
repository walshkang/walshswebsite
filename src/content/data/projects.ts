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
  {
    slug: "gradeline",
    title: "gradeline",
    tier: "featured",
    date: "2026",
    tagline:
      "Deterministic CLI grader for Brightspace that annotates PDFs and emits audit-ready grade artifacts.",
    description:
      "A Gemini-backed grading workflow where the CLI orchestrates the entire pipeline: importing Brightspace PDFs, grading with structured LLM calls, annotating submissions with check/x marks, and exporting CSVs and diagnostics for audit-ready review. Built in four days by orchestrating ChatGPT, Gemini, Copilot, and Cursor, with a local review web app for human-in-the-loop corrections.",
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
