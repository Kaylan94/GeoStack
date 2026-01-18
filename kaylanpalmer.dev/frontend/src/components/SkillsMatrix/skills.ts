export type Capability = {
  id: string;
  title: string;
  summary: string;
  outcomes: string[];
  stack: string[];
};

export const capabilities: Capability[] = [
  {
    id: "platform",
    title: "Platform Engineering",
    summary: "Designing and owning production-grade platforms.",
    outcomes: [
      "Multi-tenant API platforms",
      "High-availability services",
      "Operational ownership",
    ],
    stack: ["Node.js", "PostgreSQL", "Docker", "Nginx", "REST / JSON"],
  },
  {
    id: "geospatial",
    title: "Geospatial Systems",
    summary: "Spatial data pipelines and location intelligence.",
    outcomes: [
      "Reverse geocoding engines",
      "Tile servers & proxies",
      "PostGIS-backed APIs",
    ],
    stack: ["PostGIS", "GDAL", "Vector Tiles", "TMS / XYZ", "EPSG projections"],
  },
  {
    id: "api",
    title: "API & Backend Engineering",
    summary: "Secure, performant service layers.",
    outcomes: [
      "Public & private APIs",
      "Rate limiting & auth",
      "API gateways & proxies",
    ],
    stack: ["Express", "Fastify", "OpenAPI", "JWT", "OAuth patterns"],
  },
  {
    id: "frontend",
    title: "Frontend & UX Engineering",
    summary: "Interfaces that expose complex systems clearly.",
    outcomes: [
      "Interactive dashboards",
      "Map-based UX",
      "Performance-first UI",
    ],
    stack: [
      "React",
      "TypeScript",
      "TailwindCSS",
      "Map libraries",
      "Framer Motion",
    ],
  },
  {
    id: "devops",
    title: "DevOps & Observability",
    summary: "Owning systems beyond deployment.",
    outcomes: [
      "Containerized deployments",
      "Runtime monitoring",
      "Incident-driven design",
    ],
    stack: ["Docker", "Linux", "Snapcraft", "Logging & metrics", "CI/CD"],
  },
  {
    id: "ai",
    title: "AI Integration",
    summary: "Applying AI where it delivers real leverage.",
    outcomes: [
      "Prompt-driven workflows",
      "AI-assisted platforms",
      "Domain-aware automation",
    ],
    stack: ["LLMs", "Prompt engineering", "AI APIs", "Workflow chaining"],
  },
];
