import { Button } from "@/components/ui/button";
import { Github, Linkedin, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import Reveal from "@/components/Reveal";
import { trackEvent, type AnalyticsEvent } from "@/lib/analytics";
import { Link } from "react-router-dom";

type HeroPMProps = {
  className?: string;
};

export default function HeroPM({ className }: HeroPMProps) {
  return (
    <section
      id="home"
      className={cn(
        "relative min-h-[50vh] flex items-center justify-center overflow-hidden motion-safe:animate-in motion-safe:fade-in duration-500",
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5 rounded-3xl" />
      <div className="pointer-events-none absolute top-10 left-10 w-56 h-56 rounded-full bg-primary/10 blur-3xl motion-safe:animate-ambient" />
      <div className="pointer-events-none absolute bottom-10 right-10 w-72 h-72 rounded-full bg-accent/10 blur-3xl motion-safe:animate-ambient" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <Reveal className="space-y-6 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-left duration-500">
            <div className="space-y-3">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Walsh Kang
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">GTM Engineer & Product Strategist</p>
            </div>

            <p className="text-base md:text-lg text-muted-foreground/80 leading-relaxed max-w-xl italic">
              Many advanced products fail to scale not because the code is weak, but because institutional buying centers are complex.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              I design go-to-market systems and value architecture for complex B2B products—translating technical capability into institutional buy-in within high-friction enterprise environments.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild variant="outline" onClick={() => trackEvent("resume_click")}> 
                <Link to="/resume">
                  <FileText className="h-4 w-4 mr-2" /> View résumé
                </Link>
              </Button>
              <Button asChild variant="outline" onClick={() => trackEvent("linkedin_click")}> 
                <a href="https://linkedin.com/in/walshkang" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-4 w-4 mr-2" /> Connect on LinkedIn
                </a>
              </Button>
              <Button asChild variant="outline" onClick={() => trackEvent("github_click" as AnalyticsEvent)}> 
                <a href="https://github.com/walshkang" target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4 mr-2" /> GitHub
                </a>
              </Button>
            </div>
          </Reveal>

          <Reveal className="flex justify-center motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right duration-500 delay-100">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
              <img
                src="/lovable-uploads/79822041-ba66-4ae4-903b-a4b70a9d19dd.png"
                alt="Walsh Kang"
                loading="eager"
                fetchPriority="high"
                className="relative w-72 h-72 md:w-96 md:h-96 object-cover transition-all duration-500 ease-out supports-[pointer:fine]:group-hover:scale-105 supports-[pointer:fine]:group-hover:brightness-110"
                style={{ borderRadius: "41% 59% 48% 52% / 28% 73% 27% 72%" }}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}


