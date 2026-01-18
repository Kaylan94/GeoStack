import { useState } from "react";
import { cases } from "./cases";
import Casecard from "./CaseCard";

export default function CaseContent() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="mx-auto max-w-6xl px-6 py-24" >
      <header className="mb-12 max-w-3xl">
        <h2 className="text-3xl font-semibold">Case Studies</h2>
        <p className="mt-3 text-neutral-400">
          I design, build, and operate systems end-to-end that harness the power from spatial data
          pipelines to production APIs and user-facing platforms.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {cases.map((cas) => (
          <Casecard
            key={cas.id}
            case={cas}
            expanded={active === cas.id}
            onToggle={() => setActive(active === cas.id ? null : cas.id)}
          />
        ))}
      </div>
    </section>
  );
}
