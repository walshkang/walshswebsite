export default function Skills() {
  const groups: { label: string; items: string[] }[] = [
    {
      label: "Strategy & Discovery",
      items: ["GTM", "Roadmapping", "User interviews", "Prioritization"],
    },
    {
      label: "AI / LLM",
      items: ["Prompting", "RAG", "Evaluation", "Safety/guardrails"],
    },
    {
      label: "Analytics & Experiments",
      items: ["Metric trees", "A/B", "Event tracking", "Funnels"],
    },
    {
      label: "Delivery & Frontend",
      items: ["React", "TypeScript", "APIs", "Design systems"],
    },
  ];
  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <h2 className="text-4xl md:text-5xl font-medium text-foreground border-b-2 border-primary/30 pb-6 mb-10 tracking-tight">skills</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {groups.map((g) => (
          <div key={g.label} className="border border-border/50 rounded-lg p-5">
            <h3 className="text-lg font-medium mb-3">{g.label}</h3>
            <div className="flex flex-wrap gap-2">
              {g.items.map((item) => (
                <span key={item} className="px-3 py-1 rounded-full border border-border text-sm">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


