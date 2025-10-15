import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import { ExternalLink, Github } from "lucide-react";
import DateBadge from "@/components/DateBadge";
import { Link, useNavigate } from "react-router-dom";
import { trackEvent } from "@/lib/analytics";

type VibeApp = {
  title: string;
  date: string;
  summary: string;
  videoUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  tags: string[];
};

const apps: VibeApp[] = [
  {
    title: "last mile",
    date: "2024",
    summary:
      "Intelligent route planning that replaces walking with Citi Bike, reducing total trip time.",
    videoUrl: "https://www.youtube.com/embed/n3zf-NORBD4",
    githubUrl: "https://github.com/walshkang/transit-spoke-navigator",
    tags: ["React", "TypeScript", "Google Maps API", "Tailwind"],
  },
];

export default function FeaturedVibeApps() {
  const navigate = useNavigate();
  return (
    <section id="projects" className="max-w-5xl mx-auto px-4">
      <Reveal once={false}>
        <Link to="/projects" className="block">
          <h2 className="text-4xl md:text-5xl font-medium text-foreground border-b-2 border-primary/30 pb-6 mb-10 tracking-tight hover:text-primary transition-colors">
            featured work
          </h2>
        </Link>
      </Reveal>
      <div className="grid md:grid-cols-2 gap-8">
        {apps.map((app, index) => (
          <Reveal key={index} delay={index * 150} once={false}>
            <div className="group">
              <Card 
                className="overflow-hidden border border-border bg-card h-full group-hover:border-primary/40 transition-colors cursor-pointer"
                onClick={() => navigate('/projects')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') navigate('/projects') }}
              >
                <div className="p-6 md:p-7 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-medium text-foreground">{app.title}</h3>
                    <p className="text-foreground/70 mt-2 leading-relaxed">{app.summary}</p>
                  </div>
                  <DateBadge date={app.date} />
                </div>

                {app.videoUrl && (
                  <div className="space-y-3">
                    <AspectRatio ratio={16 / 9} className="bg-muted rounded-md overflow-hidden border border-border">
                      <iframe
                        src={app.videoUrl}
                        title={`${app.title} demo`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                        loading="lazy"
                      />
                    </AspectRatio>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {app.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  <Button asChild variant="default" size="default">
                    <Link 
                      to="/demo/transit-spoke"
                      onClick={(e) => { e.stopPropagation(); }}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.stopPropagation(); } }}
                    >
                      <ExternalLink className="h-4 w-4" />
                      Try the Live Demo
                    </Link>
                  </Button>
                  {app.githubUrl && (
                    <Button asChild variant="outline" size="default" onClick={() => trackEvent("case_study_click", { project: app.title, type: "github" })}>
                      <a 
                        href={app.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        onClick={(e) => { e.stopPropagation(); }}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.stopPropagation(); } }}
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
        ))}
      </div>
    </section>
  );
}


