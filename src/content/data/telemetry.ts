export interface TelemetryEntry {
  id: string;
  line: string;
  destination: string;
  status: string;
  metric: string;
  coordinates: [number, number]; // [lng, lat]
  nodeLabel: string;
  category: "project" | "institutional" | "blueprint";
}

export const departureEntries: TelemetryEntry[] = [
  {
    id: "sys-01",
    line: "SYS-01 // LMILE",
    destination: "URBAN TRANSIT",
    status: "DEPLOYED // 2024",
    metric: "+20 MIN SAVED",
    coordinates: [-73.9772, 40.7527],
    nodeLabel: "GRAND CENTRAL MOBILITY",
    category: "project",
  },
  {
    id: "sys-02",
    line: "SYS-02 // GRADE",
    destination: "INSTITUTIONAL AI",
    status: "ACTIVE // 2026",
    metric: "< 5 MIN BATCH",
    coordinates: [-73.9965, 40.7291],
    nodeLabel: "NYU STERN WORKFLOW",
    category: "project",
  },
  {
    id: "exp-01",
    line: "EXP-01 // FISERV",
    destination: "ENTERPRISE SALES",
    status: "SHIPPED // 2025",
    metric: "-20% CYCLE",
    coordinates: [-74.0148, 40.7048],
    nodeLabel: "FISERV // 1 BROADWAY",
    category: "institutional",
  },
  {
    id: "exp-02",
    line: "EXP-02 // JULIUS",
    destination: "B2B CONVERSION",
    status: "ACTIVE // 2025",
    metric: "AUTO PIPELINE",
    coordinates: [-73.9897, 40.7410],
    nodeLabel: "JULIUS // FLATIRON",
    category: "institutional",
  },
  {
    id: "exp-03",
    line: "EXP-03 // DTT",
    destination: "M&A STRATEGY",
    status: "CLOSED // 2024",
    metric: "VISIONPRO APP",
    coordinates: [-73.9816, 40.7590],
    nodeLabel: "DELOITTE // 30 ROCK",
    category: "institutional",
  },
  {
    id: "gtm-01",
    line: "GTM-01 // VAC",
    destination: "HEALTHCARE GTM",
    status: "VALIDATED",
    metric: "12-WK PILOT",
    coordinates: [-73.9754, 40.7423],
    nodeLabel: "VAC // MED CORRIDOR",
    category: "blueprint",
  },
  {
    id: "gtm-02",
    line: "GTM-02 // PROC",
    destination: "DEEP TECH PROC",
    status: "VALIDATED",
    metric: "SSO / PROXY AUDIT",
    coordinates: [-73.9965, 40.7291],
    nodeLabel: "PROCUREMENT ECOSYSTEM",
    category: "blueprint",
  },
];

export interface InstitutionalNode {
  id: string;
  name: string;
  callsign: string;
  coordinates: [number, number]; // [lng, lat]
  elevation: string;
}

export const institutionalNodes: InstitutionalNode[] = [
  {
    id: "node-nyu",
    name: "New York University Stern School of Business",
    callsign: "NYU STERN",
    coordinates: [-73.9965, 40.7291],
    elevation: "EL 12M",
  },
  {
    id: "node-deloitte",
    name: "Deloitte Consulting",
    callsign: "DELOITTE",
    coordinates: [-73.9816, 40.7590],
    elevation: "EL 18M",
  },
  {
    id: "node-fiserv",
    name: "Fiserv",
    callsign: "FISERV",
    coordinates: [-74.0148, 40.7048],
    elevation: "EL 5M",
  },
  {
    id: "node-julius",
    name: "Julius Education",
    callsign: "JULIUS",
    coordinates: [-73.9897, 40.7410],
    elevation: "EL 14M",
  },
];
