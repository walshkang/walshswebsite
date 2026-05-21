import Reveal from "@/components/Reveal";

export default function Skills() {
  const groups: { label: string; items: string[] }[] = [
    {
      label: "Commercial & Value Architecture",
      items: [
        "Value-based pricing",
        "TAM/SAM sizing",
        "Multi-stakeholder alignment",
        "Enterprise buying centers",
      ],
    },
    {
      label: "GTM & Distribution Systems",
      items: [
        "Friction optimization",
        "Institutional GTM",
        "Competitive positioning",
        "Sales enablement",
      ],
    },
    {
      label: "Core Technical Foundations",
      items: [
        "Deterministic LLM workflows",
        "API & ecosystem integrations",
        "Python",
        "React & TypeScript",
      ],
    },
  ];
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <Reveal once={false}>
        <h2 className="text-4xl md:text-5xl font-medium text-foreground border-b-2 border-primary/30 pb-6 mb-10 tracking-tight">
          growth & value stack
        </h2>
      </Reveal>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((g, index) => (
          <Reveal key={g.label} delay={index * 100} once={false}>
            <div className="border border-border/50 rounded-lg p-5 hover:border-primary/40 transition-colors duration-300">
              <h3 className="text-lg font-medium mb-3">{g.label}</h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full border border-border text-sm hover:border-accent/50 hover:bg-accent/10 transition-colors duration-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
