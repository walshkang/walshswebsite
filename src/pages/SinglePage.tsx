import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import DateBadge from "@/components/DateBadge";
import { Github, ArrowRight, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
// @ts-ignore
import readsContent from "@/content/queue/reads.md?raw";

// Import assets
import nyuLogo from "@/assets/nyu-logo.png";
import deloitteLogo from "@/assets/deloitte-logo.png";
import fiservLogo from "@/assets/fiserv-logo.png";
import juliusLogo from "@/assets/julius-logo.png";
import HeroPM from "@/components/HeroPM";
import OutcomeBand from "@/components/OutcomeBand";
import FeaturedVibeApps from "@/components/FeaturedVibeApps";
import ProductArtifacts from "@/components/ProductArtifacts";
import ContactCTA from "@/components/ContactCTA";
import ExperienceHighlights from "@/components/ExperienceHighlights";
import Skills from "@/components/Skills";

const SinglePage = () => {
  const [visibleSections, setVisibleSections] = useState<Set<number>>(new Set());
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = sectionRefs.current.map((ref, index) => {
      if (!ref) return null;
      
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleSections(prev => new Set(prev).add(index));
            }
          });
        },
        { threshold: 0.1 }
      );
      
      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach(observer => observer?.disconnect());
    };
  }, []);

  const timeline = [
    {
      title: "Strategic Foundation",
      company: "Deloitte Consulting",
      logo: deloitteLogo,
      date: "2021 - 2024",
      description: "Four years advising on billion-dollar M&A deals and shaping go-to-market strategies. Learned to think strategically at scale—analyzing competitive landscapes, designing five-year roadmaps, and coordinating cross-functional teams.",
      tags: ["Strategy", "M&A", "GTM"]
    },
    {
      title: "Building with AI",
      company: "Fiserv",
      logo: fiservLogo,
      date: "2025",
      description: "Created a zero-to-one sales chatbot using GPT-4 that shipped to 250+ users and reduced sales cycle time by 20%. First taste of bringing AI products from concept to production.",
      tags: ["Gen AI", "Product", "GPT-o4"]
    },
    {
      title: "Full-Stack GTM",
      company: "Julius Education",
      logo: juliusLogo,
      date: "2025",
      description: "Led entire go-to-market strategy for an AI workforce development startup—defining customer segments, orchestrating outbound campaigns, and redesigning the website UX.",
      tags: ["GTM", "UX", "Startup"]
    },
    {
      title: "Mixed Reality",
      company: "Deloitte × Apple",
      logo: deloitteLogo,
      date: "2024",
      description: "Co-led development of mixed reality collaboration software on Apple's VisionPro, working alongside developers and product managers to build tools for M&A practitioners.",
      tags: ["VisionPro", "XR", "Product"]
    },
    {
      title: "Building the Future",
      company: "NYU Stern MBA",
      logo: nyuLogo,
      date: "2024 - Present",
      description: "Pursuing MBA with focus on Strategy and Entrepreneurship. VP positions in the Stern Technology Association, Asian Business Society, and Arts, Culture & Cuisine Club.",
      tags: ["MBA", "Entrepreneurship", "Strategy"]
    }
  ];

  return (
    <div className="space-y-0">
      <HeroPM />
      <OutcomeBand />
      <FeaturedVibeApps />
      <ProductArtifacts />
      <ExperienceHighlights />
      <Skills />

      {/* Section Divider */}
      <div className="relative h-px my-48">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-border to-transparent opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent blur-sm" />
      </div>

      {/* Projects now rendered via FeaturedVibeApps */}

      {/* Section Divider */}
      <div className="relative h-px my-48">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-border to-transparent opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/20 to-transparent blur-sm" />
      </div>

      {/* About Section (kept for now) */}
      <section id="about" className="max-w-3xl mx-auto space-y-16 animate-in fade-in slide-in-from-bottom duration-700" style={{ '--tw-enter-translate-y': '2rem' } as React.CSSProperties}>
        <h2 className="text-5xl font-medium text-foreground border-b-2 border-primary/30 pb-6 mb-20 tracking-tight animate-in fade-in duration-500">about me</h2>
        
        <div className="space-y-6 animate-in fade-in duration-700">
          <p className="text-xl text-foreground/90 leading-relaxed">
            I believe the best products come from understanding both the <span className="text-primary font-medium">strategic why</span> and the <span className="text-primary font-medium">technical how</span>.
          </p>
          <p className="text-base text-foreground/70 leading-relaxed">
            I have made too many ideas that have died in PowerPoint because no one bridges the gap between vision and execution. 
            I'm learning to be the person who can do both—someone who can think through market dynamics and 
            competitive positioning, then sit down and build the thing.
          </p>
        </div>

        <div className="space-y-8">
          <h3 className="text-2xl font-medium text-foreground flex items-center gap-2">
            <span className="w-1 h-8 bg-primary rounded-full"></span>
            My Journey
          </h3>
          
          <div className="space-y-6">
            {timeline.map((item, index) => (
              <div
                key={index}
                ref={(el) => (sectionRefs.current[index] = el)}
                className={`group relative border border-border/40 rounded-lg p-6 transition-all duration-[1400ms] hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 ${
                  visibleSections.has(index)
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-lg bg-background dark:bg-white/30 border border-border/40 p-3 flex items-center justify-center group-hover:border-primary/40 group-hover:bg-background dark:group-hover:bg-white/40 transition-all duration-[600ms] group-hover:shadow-md">
                      <img 
                        src={item.logo} 
                        alt={item.company}
                        className={`w-full h-full object-contain ${
                          item.company === "Julius Education" 
                            ? "scale-125" 
                            : ""
                        }`}
                      />
                    </div>
                  </div>

                  <div className="flex-1 space-y-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex-1">
                          <h4 className="text-xl font-medium text-foreground group-hover:text-primary transition-colors duration-[600ms]">
                            {item.title}
                          </h4>
                          <p className="text-sm text-foreground/60">{item.company}</p>
                        </div>
                        <DateBadge date={item.date} />
                      </div>
                    </div>
                    
                    <p className="text-base text-foreground/70 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag, tagIndex) => (
                        <Badge 
                          key={tagIndex} 
                          variant="secondary"
                          className="text-xs hover:bg-primary/10 hover:text-primary transition-all duration-[600ms]"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div 
          ref={(el) => (sectionRefs.current[timeline.length] = el)}
          className={`border-t border-border/40 pt-8 transition-all duration-[1400ms] ${
            visibleSections.has(timeline.length)
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4'
          }`}
        >
          <p className="text-lg text-foreground/80 leading-relaxed italic">
            "Action is eloquence." - William Shakespeare
          </p>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
};

export default SinglePage;
