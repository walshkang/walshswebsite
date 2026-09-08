import Reveal from "@/components/Reveal";
import { Card } from "@/components/ui/card";

function Artifact({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card className="p-5 border border-border/60 bg-card">
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      <div className="text-sm text-foreground/80 leading-relaxed">
        {children}
      </div>
    </Card>
  );
}

export default function ProductArtifacts() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <Reveal once={false}>
        <h2 className="text-4xl md:text-5xl font-medium text-foreground border-b-2 border-primary/30 pb-6 mb-10 tracking-tight">product artifacts</h2>
      </Reveal>
      <div className="grid md:grid-cols-3 gap-6">
        <Reveal delay={100} once={false}>
          <Artifact title="PRD snippet (anonymized)">
            <ul className="list-disc pl-5 space-y-2">
              <li>Goal: Reduce qualified lead response time by 20% within a quarter.</li>
              <li>Users: AEs handling 30–50 opps/mo; need quick, accurate responses.</li>
              <li>Success: Median response time; win-rate on AI-assisted opps.</li>
            </ul>
          </Artifact>
        </Reveal>
        <Reveal delay={200} once={false}>
          <Artifact title="Metric tree (activation)">
            <ul className="list-disc pl-5 space-y-2">
              <li>Activation = Onboarded accounts × First value</li>
              <li>First value = time-to-first-success (TTV)</li>
              <li>Drivers: guided flows, contextual tips, sample data</li>
            </ul>
          </Artifact>
        </Reveal>
        <Reveal delay={300} once={false}>
          <Artifact title="Experiment plan">
            <ul className="list-disc pl-5 space-y-2">
              <li>H: Contextual prompts increase task completion by 10–15%.</li>
              <li>Variant: in-line prompt vs modal; Success: task completion, TTV.</li>
              <li>Guardrails: latency, hallucination rate (manual spot checks).</li>
            </ul>
          </Artifact>
        </Reveal>
      </div>
    </section>
  );
}


