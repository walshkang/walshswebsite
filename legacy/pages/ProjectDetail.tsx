import { useParams, Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import DateBadge from "@/components/DateBadge";
import { ExternalLink, Github } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { projects } from "@/content/data/projects";

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <PageLayout title="Project Not Found">
        <div className="text-center py-16 space-y-4">
          <p className="text-foreground/70">No project found for "{slug}".</p>
          <Button asChild variant="outline">
            <Link to="/projects">← Back to Projects</Link>
          </Button>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title={project.title}>
      <Card className="overflow-hidden border border-border bg-card">
        <div className="p-6 md:p-8 space-y-6">
          {/* Project Header */}
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-2xl font-medium text-foreground">{project.title}</h2>
              <DateBadge date={project.date} />
            </div>
            <p className="text-foreground/70 leading-relaxed">{project.description}</p>
          </div>

          {/* Video Demo */}
          {project.videoUrl && (
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-foreground/80">Demo</h3>
              <AspectRatio ratio={16 / 9} className="bg-muted rounded-md overflow-hidden border border-border">
                <iframe
                  src={project.videoUrl}
                  title={`${project.title} demo`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </AspectRatio>
            </div>
          )}

          {/* Outcomes */}
          {project.outcomes && project.outcomes.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-foreground/80">Key Outcomes</h3>
              <ul className="space-y-2 text-sm text-foreground/70">
                {project.outcomes.map((outcome, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-accent">•</span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack */}
          {project.tags.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-foreground/80">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Links */}
          <div className="flex flex-wrap gap-3 pt-2">
            {project.liveUrl && (
              <Button asChild size="default">
                {project.liveUrl.startsWith("http") ? (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                ) : (
                  <Link to={project.liveUrl}>
                    <ExternalLink className="h-4 w-4" />
                    Try the Live Demo
                  </Link>
                )}
              </Button>
            )}
            {project.githubUrl && (
              <Button asChild variant="outline" size="default">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" />
                  View on GitHub
                </a>
              </Button>
            )}
          </div>

          {/* Case Study (Markdown) */}
          {project.caseStudyMd && (
            <div className="pt-8 border-t border-border">
              <h3 className="text-sm font-medium text-foreground/80 mb-3">Case Study</h3>
              <article className="prose-custom max-w-3xl mx-auto text-foreground/80">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{project.caseStudyMd}</ReactMarkdown>
              </article>
            </div>
          )}
        </div>
      </Card>
    </PageLayout>
  );
}
