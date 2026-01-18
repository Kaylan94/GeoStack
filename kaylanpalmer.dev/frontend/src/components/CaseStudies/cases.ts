export type Case = {
  id: string;
  title: string;
  overview: string;
  problem: string[];
  solution: string[];
  impact: string[];
  tech_highlights: string[];
};

export const cases: Case[] = [
  {
    id: "hrg",
    title: "Case Study 1 — Reverse Geocoding Platform Engineering",
    overview: "Designing and owning production-grade platforms.",
    problem: [
      "High-Accuracy Reverse Geocoding Platform",
      "Poor performance under load",
      "Limited extensibility for new regions and datasets",
    ],
    solution: [
      "Built a PostGIS-backed spatial engine",
      "Layered API access with policy controls",
      "Containerized deployment for regional scaling",
    ],
    impact: [
      "Sub-second query times",
      "Reduced third-party dependency risk",
      "Enabled regional rollout with minimal overhead",
    ],
    tech_highlights: [
      "PostgreSQL + PostGIS spatial indexing",
      "Reverse geocode pipelines with distance thresholds",
      "Dockerized microservices",
      "Nginx",
      "Policy-based API access control",
    ],
  },
  {
    id: "geospatial-xyz-tile-proxy",
    title: "Case Study 2 — XYZ Tile Proxy & Coordinate Translation",
    overview:
      "Implemented a production proxy translating non-standard client tile systems into TomTom-compatible TMS requests.",
    problem: [
      "Client used a center-origin tile grid",
      "Negative tile indices",
      "External APIs required top-left origin TMS",
    ],
    solution: [
      "OpenResty + Lua-based proxy",
      "Runtime coordinate transformation",
      "Secure API key handling and rate limiting",
    ],
    impact: [
      "Seamless compatibility with external map providers",
      "Eliminated client application rewrites",
      "Improved tile fetch reliability",
    ],
    tech_highlights: [
      "Lua math for tile transforms",
      "Query sanitization and caching",
      "Zero client-side changes required",
    ],
  },
  {
    id: "ai-prompt-workflow-platform",
    title: "Case Study 3 — AI-Driven Prompt & Workflow Platform",
    overview:
      "Developed a full-stack platform enabling users to create, version, monetize, and chain AI prompts into reusable workflows.",
    problem: [
      "Prompts scattered and unstructured",
      "No composability or reuse",
      "Limited visibility into prompt effectiveness",
    ],
    solution: [
      "Centralized prompt repository",
      "Workflow graph builder",
      "API-first design",
    ],
    impact: [
      "Structured AI usage across teams",
      "RFaster experimentation cycles",
      "oundation for prompt monetization",
    ],
    tech_highlights: [
      "React + Redux frontend",
      "Node.js + Express backend",
      "Infinite scroll & search indexing",
      "Workflow dependency resolution",
    ],
  },
  {
    id: "frontend-device-telemetry",
    title: "Case Study 4 — Device Telemetry & Sync Infrastructure",
    overview:
      "Designed device-side services to manage telemetry reporting, configuration sync, and lifecycle events for deployed hardware.",
    problem: [
      "Intermittent connectivity",
      "Remote fleet management",
      "Secure state reporting",
    ],
    solution: [
      "Snap-based services",
      "Syncthing for resilient sync",
      "Automated telemetry ingestion",
    ],
    impact: ["Interactive dashboards", "Map-based UX", "Performance-first UI"],
    tech_highlights: [
      "Linux system services",
      "Snapcraft packaging",
      "Secure sync pipelines",
      "Operational observability",
    ],
  }
];
