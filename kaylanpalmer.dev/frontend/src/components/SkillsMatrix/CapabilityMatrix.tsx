import { useState } from "react";
// import { Skills } from "./skills";
import { capabilities } from "./capabilities";
import CapabilityCard from "./CapabilityCard";

export default function CapabilityMatrix() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <header className="mb-12 max-w-3xl">
        <h2 className="text-3xl font-semibold">Capabilities</h2>
        <p className="mt-3 text-neutral-400">
          I design, build, and operate systems end-to-end that harness the power from spatial data
          pipelines to production APIs and user-facing platforms.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-2">
        {capabilities.map((cap) => (
          <CapabilityCard
            key={cap.id}
            capability={cap}
            expanded={active === cap.id}
            onToggle={() => setActive(active === cap.id ? null : cap.id)}
          />
        ))}
      </div>
    </section>
  );
}
