import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Reveal from "@/components/Reveal";
import { blueprints } from "@/content/data/blueprints";

function BlueprintCard({ blueprint, index }: { blueprint: (typeof blueprints)[0]; index: number }) {
  return (
    <Reveal delay={index * 150} direction="up" once={false}>
      <Card className="border border-border bg-card h-full hover:border-primary/40 transition-colors">
        <div className="p-6 md:p-7 space-y-4">
          <h3 className="text-xl md:text-2xl font-medium text-foreground leading-tight">
            {blueprint.title}
          </h3>
          <p className="text-foreground/70 leading-relaxed">{blueprint.problem}</p>

          <Accordion type="single" collapsible>
            <AccordionItem value="framework" className="border-none">
              <AccordionTrigger className="py-2 text-sm text-primary hover:no-underline">
                View framework
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4 pt-2">
                  <ul className="space-y-3">
                    {blueprint.frameworks.map((item) => (
                      <li
                        key={item.slice(0, 40)}
                        className="text-sm text-foreground/70 leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-primary/60"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-foreground/60 italic border-l-2 border-primary/30 pl-4">
                    {blueprint.proofLine}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {blueprint.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </Card>
    </Reveal>
  );
}

export default function EnterpriseGTMBlueprints() {
  return (
    <section id="blueprints" className="max-w-7xl mx-auto px-4 md:px-8">
      <Reveal once={false}>
        <h2 className="text-4xl md:text-5xl font-medium text-foreground border-b-2 border-primary/30 pb-6 mb-10 tracking-tight">
          enterprise gtm blueprints
        </h2>
      </Reveal>
      <div className="grid md:grid-cols-2 gap-8">
        {blueprints.map((blueprint, index) => (
          <BlueprintCard key={blueprint.slug} blueprint={blueprint} index={index} />
        ))}
      </div>
    </section>
  );
}
