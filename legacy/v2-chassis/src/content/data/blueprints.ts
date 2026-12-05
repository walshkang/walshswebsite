export interface Blueprint {
  slug: string;
  title: string;
  problem: string;
  frameworks: string[];
  proofLine: string;
  tags: string[];
}

export const blueprints: Blueprint[] = [
  {
    slug: "healthcare-gtm",
    title: "High-Friction B2B Healthcare GTM Architecture",
    problem:
      "Digital health platforms often stall because they treat a hospital as a single buyer—ignoring the fragmented priorities of institutional stakeholders across clinical, IT, finance, and risk.",
    frameworks: [
      "Value Analysis Committee (VAC) mapping: distinct collateral and value propositions for clinical leadership (burnout reduction), patient risk management (compliance and liability), health IT (cybersecurity/SOC2), and CFOs (preventable cost mitigation).",
      "Value-based pricing design: pricing mechanics that map software utility directly to institutional savings—translating avoidable readmission costs into structured per-seat or per-patient SaaS value.",
      "Frictionless pilot deployment: integration strategies that enable immediate, device-agnostic, low-barrier launch options to bypass lengthy IT queues, with phased EHR/FHIR API integration.",
    ],
    proofLine:
      "Mapped four buying-center personas and structured a phased pilot deployment across a 12-week institutional rollout design.",
    tags: [
      "Value Architecture",
      "Enterprise Buying Centers",
      "VAC",
      "Multi-Stakeholder Alignment",
    ],
  },
  {
    slug: "deep-tech-procurement",
    title: "Deep Tech & Institutional Procurement Systems",
    problem:
      "Advanced AI and research tools face high friction moving from individual end-user adoption to institutional procurement—blocked by fragmented ecosystems, authentication constraints, and misaligned value narratives.",
    frameworks: [
      "Ecosystem integration audit: mapping technical barriers to enterprise-wide utilization—fragmented university database ecosystems, SSO requirements, and proxy authentication for off-campus users.",
      "Persona value realization: GTM frameworks that align immediate utility for advanced end-users (researchers, PhDs) with cost-justification mandates of institutional buyers and procurement boards.",
      "Bottom-up to top-down conversion: structured adoption pathways that convert individual champions into procurement-ready business cases with quantified institutional ROI.",
    ],
    proofLine:
      "Audited SSO and proxy authentication constraints across a multi-database research ecosystem to unblock institutional procurement for an AI research tool.",
    tags: [
      "Institutional GTM",
      "User Friction Analysis",
      "Ecosystem Integration",
      "Procurement",
    ],
  },
];
