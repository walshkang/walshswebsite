import Reveal from "@/components/Reveal";
import DateBadge from "@/components/DateBadge";

type Item = {
  company: string;
  role: string;
  date: string;
  bullets: string[];
};

const items: Item[] = [
  {
    company: "Fiserv",
    role: "AI Product (contract)",
    date: "2025",
    bullets: [
      "Shipped sales enablement chatbot to 250+ users; ~20% cycle time reduction.",
      "Drove v1 scope and guardrails; integrated GPT-4 and internal KB.",
    ],
  },
  {
    company: "Deloitte",
    role: "Consultant, Strategy",
    date: "2021–2024",
    bullets: [
      "Led GTM workstreams for M&A; roadmap and operating model design.",
      "Partnered with cross‑functional teams to land 5‑year growth initiatives.",
    ],
  },
];

export default function ExperienceHighlights() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <h2 className="text-4xl md:text-5xl font-medium text-foreground border-b-2 border-primary/30 pb-6 mb-10 tracking-tight">experience</h2>
      <div className="space-y-6">
        {items.map((it, idx) => (
          <Reveal key={idx} className="border border-border/50 rounded-lg p-5 transition-all duration-500">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-medium">{it.role}</h3>
                <p className="text-sm text-foreground/70">{it.company}</p>
              </div>
              <DateBadge date={it.date} />
            </div>
            <ul className="mt-3 space-y-2 text-foreground/80 text-sm">
              {it.bullets.map((b, i) => (
                <li key={i} className="leading-relaxed">{b}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}


