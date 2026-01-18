import { motion, AnimatePresence } from "framer-motion";
import type { ArchNode } from "./architecture";

type Props = {
  node: ArchNode;
  active: boolean;
  onClick: () => void;
};

export default function ArchitectureNode({ node, active, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-6 cursor-pointer hover:border-neutral-700"
    >
      <h3 className="text-lg font-medium">{node.title}</h3>
      <p className="mt-2 text-sm text-neutral-400">{node.description}</p>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4"
          >
            <div className="flex flex-wrap gap-2">
              {node.stack.map((s) => (
                <span
                  key={s}
                  className="rounded bg-neutral-800 px-2 py-1 text-xs font-mono"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
