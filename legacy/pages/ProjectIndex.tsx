import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import DateBadge from "@/components/DateBadge";
import { heroProjects, featuredProjects, experiments } from "@/content/data/projects";

export default function ProjectIndex() {
  return (
    <PageLayout title="Technical Validation">
      <p className="text-foreground/60 -mt-2 mb-8">
        Selected builds that prove systems thinking in code.
      </p>
      {heroProjects.length > 0 && (
        <section className="space-y-6">
          {heroProjects.map((project) => (
            <Link key={project.slug} to={`/projects/${project.slug}`} className="block group">
              <Card className="overflow-hidden border border-border bg-card group-hover:border-primary/40 transition-colors">
                <div className="p-6 md:p-8 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-medium text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-foreground/70 mt-2 leading-relaxed">{project.tagline}</p>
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
                </div>
              </Card>
            </Link>
          ))}
        </section>
      )}

      {featuredProjects.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-medium text-foreground">Featured</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {featuredProjects.map((project) => (
              <Link key={project.slug} to={`/projects/${project.slug}`} className="block group">
                <Card className="overflow-hidden border border-border bg-card h-full group-hover:border-primary/40 transition-colors">
                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl font-medium text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <DateBadge date={project.date} />
                    </div>
                    <p className="text-sm text-foreground/70 leading-relaxed">{project.tagline}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}

      {experiments.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-medium text-foreground">Experiments</h2>
          <div className="space-y-3">
            {experiments.map((project) => (
              <Link key={project.slug} to={`/projects/${project.slug}`} className="block group">
                <div className="border border-border/50 rounded-lg p-4 group-hover:border-primary/40 transition-colors flex items-center justify-between gap-4">
                  <div>
                    <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </span>
                    <span className="text-sm text-foreground/60 ml-3">{project.tagline}</span>
                  </div>
                  <DateBadge date={project.date} />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </PageLayout>
  );
}
