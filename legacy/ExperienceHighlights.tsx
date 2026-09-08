import Reveal from "@/components/Reveal";
import DateBadge from "@/components/DateBadge";
import { experiences } from "@/content/data/experience";

export default function ExperienceHighlights() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <h2 className="text-4xl md:text-5xl font-medium text-foreground border-b-2 border-primary/30 pb-6 mb-10 tracking-tight">experience</h2>
      <div className="space-y-6">
        {experiences.map((it, idx) => (
          <Reveal key={idx} className="border border-border/50 rounded-lg p-5 transition-all duration-500">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-medium">{it.role}</h3>
                <p className="text-sm text-foreground/70">{it.company}</p>
              </div>
              <DateBadge date={it.date} />
            </div>
            <p className="mt-3 text-foreground/80 text-sm leading-relaxed">{it.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

