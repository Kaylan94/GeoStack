import { motion, AnimatePresence } from "framer-motion";
import type { Case } from "./cases";

type Props = {
  case: Case;
  expanded: boolean;
  onToggle: () => void;
};

export default function CaseCard({
  case: cas,
  expanded,
  onToggle,
}: Props) {
  return (
    <div
      onClick={onToggle}
      className="cursor-pointer rounded-xl border border-neutral-800 bg-neutral-900/40 p-6 transition hover:border-neutral-700"
    >
      <h3 className="text-lg font-medium">{cas.title}</h3>
      <p className="mt-2 text-sm text-neutral-400">{cas.overview}</p>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 space-y-4"
          >
            <div>
              <div className="mb-1 text-xs uppercase text-neutral-500">
                The Problem
              </div>
              <ul className="list-disc pl-5 text-sm text-neutral-300">
                {cas.problem.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
              <div className="mb-1 text-xs uppercase text-neutral-500">
                The Solution
              </div>
              <ul className="list-disc pl-5 text-sm text-neutral-300">
                {cas.solution.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
              <div className="mb-1 text-xs uppercase text-neutral-500">
                <b>Impact</b>
              </div>
              <ul className="list-disc pl-5 text-sm text-neutral-300">
                {cas.impact.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-1 text-xs uppercase text-neutral-500">
                Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {cas.tech_highlights.map((s) => (
                  <span
                    key={s}
                    className="rounded bg-neutral-800 px-2 py-1 text-xs font-mono"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
