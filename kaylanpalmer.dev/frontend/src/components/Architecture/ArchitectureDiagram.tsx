import { useState } from "react";
import { architecture } from "./architecture";
import ArchitectureNode from "./ArchitectureNode";

export default function ArchitectureDiagram() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <header className="mb-12 max-w-3xl">
        <h2 className="text-3xl font-semibold">Architecture Snapshot</h2>
        <p className="mt-3 text-neutral-400">
          I design and operate spatially-aware, API-first platforms where data,
          infrastructure, and user experience are treated as a single system.
        </p>
        <p className="mt-3 text-accent-400">
          How I structure, scale, and operate production systems.
        </p>
      </header>
    
      <div className="grid gap-6">
        {architecture.map((node) => (
          <ArchitectureNode
            key={node.id}
            node={node}
            active={active === node.id}
            onClick={() => setActive(active === node.id ? null : node.id)}
          />
        ))}
      </div>
    </section>
  );
}
