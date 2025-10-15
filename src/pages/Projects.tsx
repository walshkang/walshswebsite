import PageLayout from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import DateBadge from "@/components/DateBadge";
import { Github } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
// @ts-ignore
import lastMileMd from "@/content/projects/last-mile.md?raw";

const Projects = () => {
  return (
    <PageLayout title="Projects">
      <Card className="overflow-hidden border border-border bg-card">
        <div className="p-6 md:p-8 space-y-6">
          {/* Project Header */}
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-2xl font-medium text-foreground">
                last mile
              </h2>
              <DateBadge date="2024" />
            </div>
            <p className="text-foreground/70 leading-relaxed">
              An intelligent route planning tool that optimizes urban commutes by combining bike-sharing services with public transit. Calculates time-efficient routes that replace walking segments with Citi Bike rides.
            </p>
          </div>

          {/* Video Demo Section */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-foreground/80">Demo</h3>
            <AspectRatio ratio={16 / 9} className="bg-muted rounded-md overflow-hidden border border-border">
              <iframe
                src="https://www.youtube.com/embed/n3zf-NORBD4"
                title="last mile demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </AspectRatio>
          </div>

          {/* Features */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-foreground/80">Key Features</h3>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li className="flex gap-2">
                <span className="text-accent">•</span>
                <span>Multi-modal routing combining walking, Citi Bike, and subway transit</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent">•</span>
                <span>Real-time Citi Bike station availability and docking information</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent">•</span>
                <span>Interactive mapping with step-by-step directions</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent">•</span>
                <span>Natural language search powered by AI</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent">•</span>
                <span>Time savings comparison between route options</span>
              </li>
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-foreground/80">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">React</Badge>
              <Badge variant="outline">TypeScript</Badge>
              <Badge variant="outline">Google Maps API</Badge>
              <Badge variant="outline">Vite</Badge>
              <Badge variant="outline">Tailwind CSS</Badge>
              <Badge variant="outline">GBFS Integration</Badge>
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-3 pt-2">
            <Button asChild size="default">
              <Link to="/demo/transit-spoke">
                <ExternalLink className="h-4 w-4" />
                Try the Live Demo
              </Link>
            </Button>
            <Button 
              asChild
              variant="outline"
              size="default"
            >
              <a 
                href="https://github.com/walshkang/transit-spoke-navigator" 
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-4 w-4" />
                View on GitHub
              </a>
            </Button>
          </div>

          {/* Case Study (Markdown) */}
          <div className="pt-8 border-t border-border">
            <h3 className="text-sm font-medium text-foreground/80 mb-3">Case Study</h3>
            <article className="prose prose-invert max-w-none prose-headings:font-medium prose-p:leading-relaxed prose-a:text-primary prose-li:marker:text-accent">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{lastMileMd}</ReactMarkdown>
            </article>
          </div>
        </div>
      </Card>
    </PageLayout>
  );
};

export default Projects;
