import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import { ExternalLink, Github } from "lucide-react";
import DateBadge from "@/components/DateBadge";
import { Link, useNavigate } from "react-router-dom";
import { trackEvent } from "@/lib/analytics";
import { heroProjects, featuredProjects } from "@/content/data/projects";
import type { Project } from "@/content/data/projects";

const displayProjects = [...heroProjects, ...featuredProjects];

function HeroProjectCard({ project }: { project: Project }) {
  const navigate = useNavigate();
  return (
    <Reveal direction="up" once={false}>
      <div className="group">
        <Card
          className="overflow-hidden border border-border bg-card group-hover:border-primary/40 transition-colors cursor-pointer"
          onClick={() => navigate(`/projects/${project.slug}`)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") navigate(`/projects/${project.slug}`);
          }}
        >
          <div className="grid md:grid-cols-2 gap-0">
            {project.videoUrl && (
              <div className="md:order-2">
                <AspectRatio ratio={16 / 9} className="bg-muted overflow-hidden">
                  <iframe
                    src={project.videoUrl}
                    title={`${project.title} demo`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                    loading="lazy"
                  />
                </AspectRatio>
              </div>
            )}
            <div className="p-8 md:p-10 space-y-6 flex flex-col justify-center md:order-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-3xl md:text-4xl font-medium text-foreground leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-foreground/70 mt-3 leading-relaxed text-lg">{project.tagline}</p>
                </div>
                <DateBadge date={project.date} />
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="flex gap-3 pt-2">
                {project.liveUrl && (
                  <Button asChild variant="default" size="default">
                    <Link
                      to={project.liveUrl}
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") e.stopPropagation();
                      }}
                    >
                      <ExternalLink className="h-4 w-4" />
                      Try the Live Demo
                    </Link>
                  </Button>
                )}
                {project.githubUrl && (
                  <Button asChild variant="outline" size="default">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        trackEvent("case_study_click", { project: project.title, type: "github" });
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") e.stopPropagation();
                      }}
                    >
                      <Github className="h-4 w-4" />
                      View on GitHub
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </Reveal>
  );
}

function StandardProjectCard({ project, index }: { project: Project; index: number }) {
  const navigate = useNavigate();
  return (
    <Reveal delay={index * 150} direction="up" once={false}>
      <div className="group">
        <Card
          className="overflow-hidden border border-border bg-card h-full group-hover:border-primary/40 transition-colors cursor-pointer"
          onClick={() => navigate(`/projects/${project.slug}`)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") navigate(`/projects/${project.slug}`);
          }}
        >
          <div className="p-6 md:p-7 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-medium text-foreground">{project.title}</h3>
                <p className="text-foreground/70 mt-2 leading-relaxed">{project.tagline}</p>
              </div>
              <DateBadge date={project.date} />
            </div>
            {project.videoUrl && (
              <div className="space-y-3">
                <AspectRatio ratio={16 / 9} className="bg-muted rounded-md overflow-hidden border border-border">
                  <iframe
                    src={project.videoUrl}
                    title={`${project.title} demo`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                    loading="lazy"
                  />
                </AspectRatio>
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
            <div className="flex gap-3 pt-2">
              {project.liveUrl && (
                <Button asChild variant="default" size="default">
                  <Link
                    to={project.liveUrl}
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") e.stopPropagation();
                    }}
                  >
                    <ExternalLink className="h-4 w-4" />
                    Try the Live Demo
                  </Link>
                </Button>
              )}
              {project.githubUrl && (
                <Button asChild variant="outline" size="default">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                      trackEvent("case_study_click", { project: project.title, type: "github" });
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") e.stopPropagation();
                    }}
                  >
                    <Github className="h-4 w-4" />
                    View on GitHub
                  </a>
                </Button>
              )}
            </div>
          </div>
        </Card>
      </div>
    </Reveal>
  );
}

export default function TechnicalValidation() {
  const heroItems = displayProjects.filter((p) => p.tier === "hero");
  const restItems = displayProjects.filter((p) => p.tier !== "hero");

  return (
    <section id="projects" className="max-w-7xl mx-auto px-4 md:px-8">
      <Reveal once={false}>
        <Link to="/projects" className="block">
          <h2 className="text-4xl md:text-5xl font-medium text-foreground border-b-2 border-primary/30 pb-6 mb-4 tracking-tight hover:text-primary transition-colors">
            technical validation
          </h2>
        </Link>
        <p className="text-foreground/60 mb-10">
          Selected builds that prove systems thinking in code.
        </p>
      </Reveal>
      <div className="space-y-8">
        {heroItems.map((project) => (
          <HeroProjectCard key={project.slug} project={project} />
        ))}
        {restItems.length > 0 && (
          <div className="grid md:grid-cols-2 gap-8">
            {restItems.map((project, index) => (
              <StandardProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
