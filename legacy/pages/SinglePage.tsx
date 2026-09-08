import { Badge } from "@/components/ui/badge";
import DateBadge from "@/components/DateBadge";
import { useState, useEffect, useRef } from "react";
import HeroPM from "@/components/HeroPM";
import OutcomeBand from "@/components/OutcomeBand";
import EnterpriseGTMBlueprints from "@/components/EnterpriseGTMBlueprints";
import TechnicalValidation from "@/components/TechnicalValidation";
import ContactCTA from "@/components/ContactCTA";
import Skills from "@/components/Skills";
import Reveal from "@/components/Reveal";
import { experiences } from "@/content/data/experience";

const SinglePage = () => {
  const [visibleSections, setVisibleSections] = useState<Set<number>>(new Set());
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = sectionRefs.current.map((ref, index) => {
      if (!ref) return null;
      
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            setVisibleSections(prev => {
              const newSet = new Set(prev);
              if (entry.isIntersecting) {
                newSet.add(index);
              } else {
                newSet.delete(index);
              }
              return newSet;
            });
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

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="py-10 md:py-14">
        <HeroPM />
      </section>

      {/* Logo Marquee Band */}
      <OutcomeBand />

      {/* Enterprise GTM Blueprints */}
      <section className="py-16 md:py-24">
        <EnterpriseGTMBlueprints />
      </section>

      {/* Section Divider */}
      <div className="relative h-px my-16 md:my-24 max-w-7xl mx-auto px-4 md:px-8">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-border to-transparent opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent blur-sm" />
      </div>

      {/* Technical Validation */}
      <section className="py-16 md:py-24">
        <TechnicalValidation />
      </section>

      {/* Skills Section */}
      <section className="py-12 md:py-16">
        <Skills />
      </section>

      {/* Section Divider */}
      <div className="relative h-px my-16 md:my-24 max-w-7xl mx-auto px-4 md:px-8">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-border to-transparent opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent blur-sm" />
      </div>

      {/* About Section */}
      <section id="about" className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <Reveal direction="up">
          <h2 className="text-4xl md:text-5xl font-medium text-foreground border-b-2 border-primary/30 pb-6 mb-16 tracking-tight">about me</h2>
        </Reveal>
        
        <div className="space-y-6 animate-in fade-in duration-700">
          <p className="text-xl text-foreground/90 leading-relaxed">
            I operate at the intersection of <span className="text-primary font-medium">go-to-market strategy</span> and <span className="text-primary font-medium">technical execution</span>—designing systems that translate product capability into institutional adoption.
          </p>
          <p className="text-base text-foreground/70 leading-relaxed">
            Complex B2B products fail in the gap between what engineering builds and what buying centers need to hear. I bridge that gap—mapping enterprise stakeholders, engineering value architecture, and building the tools that prove it works.
          </p>
        </div>

        <div className="space-y-8 mt-16">
          <h3 className="text-2xl font-medium text-foreground flex items-center gap-2">
            <span className="w-1 h-8 bg-primary rounded-full"></span>
            My Journey
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {experiences.map((item, index) => (
              <div
                key={index}
                ref={(el) => (sectionRefs.current[index] = el)}
                className={`group relative border border-border/40 rounded-lg p-6 transition-all duration-[1400ms] hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 ${
                  index === 0 ? "md:col-span-2" : ""
                } ${
                  visibleSections.has(index)
                    ? 'opacity-100 translate-x-0 translate-y-0'
                    : index === 0
                      ? 'opacity-0 translate-y-4'
                      : index % 2 === 1
                        ? 'opacity-0 translate-x-8'
                        : 'opacity-0 -translate-x-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`flex gap-6 ${index === 0 ? "md:flex-row" : ""}`}>
                  <div className="flex-shrink-0">
                    <div className={`rounded-lg bg-card border border-border/40 p-3 flex items-center justify-center group-hover:border-primary/40 group-hover:bg-accent/10 transition-all duration-[600ms] group-hover:shadow-md ${
                      index === 0 ? "w-24 h-24" : "w-20 h-20"
                    }`}>
                      <img 
                        src={item.logo} 
                        alt={item.company}
                        className={`w-full h-full object-contain dark:brightness-90 ${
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
                          <h4 className={`font-medium text-foreground group-hover:text-primary transition-colors duration-[600ms] ${
                            index === 0 ? "text-2xl" : "text-xl"
                          }`}>
                            {item.role}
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
          ref={(el) => (sectionRefs.current[experiences.length] = el)}
          className={`border-t border-border/40 pt-8 mt-12 transition-all duration-[1400ms] ${
            visibleSections.has(experiences.length)
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4'
          }`}
        >
          <p className="text-lg text-foreground/80 leading-relaxed italic">
            "Action is eloquence." - William Shakespeare
          </p>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-0">
        <ContactCTA />
      </section>
    </div>
  );
};

export default SinglePage;
