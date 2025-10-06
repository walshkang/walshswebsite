import PageLayout from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const Projects = () => {
  return (
    <PageLayout title="projects">
      <div className="space-y-8">
        <Card className="overflow-hidden border border-border bg-card">
        <div className="p-6 md:p-8 space-y-6">
          {/* Project Header */}
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-2xl font-medium text-foreground">
                Transit Spoke Navigator
              </h2>
              <Badge variant="secondary" className="shrink-0">
                2024
              </Badge>
            </div>
            <p className="text-foreground/70 leading-relaxed">
              An intelligent route planning tool that optimizes urban commutes by combining bike-sharing services with public transit. Calculates time-efficient routes that replace walking segments with Citi Bike rides.
            </p>
          </div>

          {/* Video Demo Section */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-foreground/80">Demo</h3>
            <AspectRatio ratio={16 / 9} className="bg-muted rounded-md flex items-center justify-center border border-border">
              <p className="text-sm text-muted-foreground">Video demo will be embedded here</p>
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
            <a 
              href="#" 
              className="text-sm text-foreground underline decoration-muted hover:text-accent hover:decoration-accent transition-colors"
            >
              View Project
            </a>
            <span className="text-muted-foreground">•</span>
            <a 
              href="#" 
              className="text-sm text-foreground underline decoration-muted hover:text-accent hover:decoration-accent transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden border border-border bg-card">
        <div className="p-6 md:p-8 space-y-6">
          {/* Project Header */}
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-2xl font-medium text-foreground">
                Personal Portfolio
              </h2>
              <Badge variant="secondary" className="shrink-0">
                2024
              </Badge>
            </div>
            <p className="text-foreground/70 leading-relaxed">
              A minimal portfolio site built with React and Tailwind CSS. Designed with Japanese stationary-inspired aesthetics, featuring soft earth tones, subtle animations, and a content-first approach.
            </p>
          </div>

          {/* Features */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-foreground/80">Design Philosophy</h3>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li className="flex gap-2">
                <span className="text-accent">•</span>
                <span>Notion and Japanese stationary-inspired color palettes</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent">•</span>
                <span>Subtle fade-in animations and smooth transitions</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent">•</span>
                <span>Content-first approach with generous whitespace</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent">•</span>
                <span>Fully responsive and accessible design</span>
              </li>
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-foreground/80">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">React</Badge>
              <Badge variant="outline">TypeScript</Badge>
              <Badge variant="outline">Tailwind CSS</Badge>
              <Badge variant="outline">Vite</Badge>
              <Badge variant="outline">React Router</Badge>
              <Badge variant="outline">React Markdown</Badge>
            </div>
          </div>
        </div>
      </Card>

      <div className="text-center py-8">
        <p className="text-muted-foreground text-sm">
          More projects coming soon. Currently exploring AI applications in urban planning 
          and data visualization tools for transit systems.
        </p>
      </div>
      </div>
    </PageLayout>
  );
};

export default Projects;
