import { motion, AnimatePresence } from "framer-motion";
import type { Capability } from "./capabilities";

type Props = {
  capability: Capability;
  expanded: boolean;
  onToggle: () => void;
};

export default function CapabilityCard({
  capability,
  expanded,
  onToggle,
}: Props) {
  return (
    <div
      onClick={onToggle}
      className="cursor-pointer rounded-xl border border-neutral-800 bg-neutral-900/40 p-6 transition hover:border-teal-700"
    >
      <h3 className="text-lg font-medium">{capability.title}</h3>
      <p className="mt-2 text-sm text-neutral-400">{capability.summary}</p>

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
                Outcomes
              </div>
              <ul className="list-disc pl-5 text-sm text-neutral-300">
                {capability.outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-1 text-xs uppercase text-neutral-500">
                Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {capability.stack.map((s) => (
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
