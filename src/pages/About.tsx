import { useState, useEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import nyuLogo from "@/assets/nyu-logo.png";
import deloitteLogo from "@/assets/deloitte-logo.png";
import fiservLogo from "@/assets/fiserv-logo.png";
import juliusLogo from "@/assets/julius-logo.png";

const About = () => {
  const [visibleSections, setVisibleSections] = useState<Set<number>>(new Set());
  const [dates, setDates] = useState<(Date | undefined)[]>([undefined, undefined, undefined, undefined, undefined]);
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
      description: "Three years advising on billion-dollar M&A deals and shaping go-to-market strategies. Learned to think strategically at scale—analyzing competitive landscapes, designing five-year roadmaps, and coordinating cross-functional teams.",
      tags: ["Strategy", "M&A", "GTM"]
    },
    {
      title: "Building with AI",
      company: "Fiserv",
      logo: fiservLogo,
      description: "Created a zero-to-one sales chatbot using GPT-4 that shipped to 250+ users and reduced sales cycle time by 20%. First taste of bringing AI products from concept to production.",
      tags: ["AI/ML", "Product", "GPT-4"]
    },
    {
      title: "Full-Stack GTM",
      company: "Julius Education",
      logo: juliusLogo,
      description: "Led entire go-to-market strategy for an AI workforce development startup—defining customer segments, orchestrating outbound campaigns, and redesigning the website UX.",
      tags: ["GTM", "UX", "Startup"]
    },
    {
      title: "Mixed Reality",
      company: "Deloitte × Apple",
      logo: deloitteLogo,
      description: "Co-led development of mixed reality collaboration software on Apple's VisionPro, working alongside developers and product managers to build tools for M&A practitioners.",
      tags: ["VisionPro", "XR", "Product"]
    },
    {
      title: "Building the Future",
      company: "NYU Stern MBA",
      logo: nyuLogo,
      description: "Pursuing MBA with focus on Strategy, Entrepreneurship, and Innovation. Real ambition: build products that solve real problems, ship them to real users, and eventually found a company.",
      tags: ["MBA", "Entrepreneurship", "Innovation"]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-16">
      {/* Hero Section */}
      <div className="space-y-6 animate-in fade-in duration-700">
        <h1 className="text-5xl font-medium text-foreground">about me</h1>
        <p className="text-xl text-foreground/90 leading-relaxed">
          I believe the best products come from understanding both the <span className="text-primary font-medium">strategic why</span> and the <span className="text-primary font-medium">technical how</span>.
        </p>
        <p className="text-base text-foreground/70 leading-relaxed">
          Too many ideas die in PowerPoint because no one bridges the gap between vision and execution. 
          I'm learning to be the person who can do both—someone who can think through market dynamics and 
          competitive positioning, then sit down and actually build the thing.
        </p>
      </div>

      {/* Journey Timeline */}
      <div className="space-y-8">
        <h2 className="text-2xl font-medium text-foreground flex items-center gap-2">
          <span className="w-1 h-8 bg-primary rounded-full"></span>
          My Journey
        </h2>
        
        <div className="space-y-6">
          {timeline.map((item, index) => (
            <div
              key={index}
              ref={(el) => (sectionRefs.current[index] = el)}
              className={`group relative border border-border/40 rounded-lg p-6 transition-all duration-700 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 ${
                visibleSections.has(index)
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 translate-x-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex gap-6">
                {/* Logo */}
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-lg bg-background border border-border/40 p-3 flex items-center justify-center group-hover:border-primary/40 transition-all duration-300 group-hover:shadow-md">
                    <img 
                      src={item.logo} 
                      alt={item.company}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-3">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                          {item.title}
                        </h3>
                        <p className="text-sm text-foreground/60">{item.company}</p>
                      </div>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            className={cn(
                              "justify-start text-left font-normal",
                              !dates[index] && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dates[index] ? format(dates[index]!, "MMM yyyy") : "Add date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="end">
                          <Calendar
                            mode="single"
                            selected={dates[index]}
                            onSelect={(date) => {
                              const newDates = [...dates];
                              newDates[index] = date;
                              setDates(newDates);
                            }}
                            initialFocus
                            className="pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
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
                        className="text-xs hover:bg-primary/10 hover:text-primary transition-all duration-300"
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

      {/* CTA Section */}
      <div 
        ref={(el) => (sectionRefs.current[timeline.length] = el)}
        className={`border-t border-border/40 pt-8 transition-all duration-700 ${
          visibleSections.has(timeline.length)
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4'
        }`}
      >
        <p className="text-lg text-foreground/80 leading-relaxed italic">
          "I'm done watching from the sidelines—I want to be in the arena, building things that matter."
        </p>
      </div>
    </div>
  );
};

export default About;