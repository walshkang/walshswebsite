export interface SkillGroup {
  label: string;
  items: string[];
}

export default function Skills() {
  const groups: SkillGroup[] = [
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
    <div className="space-y-6">
      {groups.map((g) => (
        <div key={g.label} className="border border-border-hairline p-4">
          <h3 className="text-sm font-mono uppercase mb-2 text-ink-primary">{g.label}</h3>
          <div className="flex flex-wrap gap-2">
            {g.items.map((item) => (
              <span
                key={item}
                className="px-2 py-0.5 border border-border-hairline text-xs font-mono text-ink-secondary"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
