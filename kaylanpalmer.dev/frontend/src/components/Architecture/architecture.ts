export type ArchNode = {
  id: string;
  title: string;
  description: string;
  stack: string[];
};

export const architecture: ArchNode[] = [
  {
    id: "client",
    title: "Client Layer",
    description: "Web, mobile, and map-based clients consuming APIs and tiles.",
    stack: ["React", "TypeScript", "Map SDKs"],
  },
  {
    id: "edge",
    title: "Edge & Proxy",
    description:
      "Traffic shaping, security, protocol translation, and caching.",
    stack: ["Nginx", "OpenResty", "Lua", "Rate limiting"],
  },
  {
    id: "services",
    title: "Service Layer",
    description: "Business logic, reverse geocoding, and orchestration.",
    stack: ["Node.js", "Express", "REST", "Docker"],
  },
  {
    id: "data",
    title: "Data & Intelligence",
    description: "Spatial datasets, enrichment, and AI-driven insights.",
    stack: ["PostgreSQL", "PostGIS", "AI APIs"],
  },
  {
    id: "ops",
    title: "Observability & Ops",
    description: "Monitoring, debugging, and operational visibility.",
    stack: ["Logs", "Metrics", "Alerting", "Linux"],
  },
];
