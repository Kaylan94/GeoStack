import { motion } from "framer-motion";
import StatusMetric from "./StatusMetric";
import { systemStatus } from "./mockStatus";

export default function SystemStatus() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="border-t border-neutral-800 bg-black/40 backdrop-blur-sm"
    >
      <div className="mx-auto max-w-6xl px-6 py-6">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tracking-widest text-neutral-500">
              SYSTEM STATUS
            </span>
            <span className="flex items-center gap-2 text-xs text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              {/* {systemStatus.state} */}
            </span>
          </div>

          {/* <div className="text-xs font-mono text-neutral-500">
            updated {new Date(systemStatus.lastUpdated).toUTCString()}
          </div> */}
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {systemStatus.metrics.map((m) => (
            <StatusMetric
              key={m.label}
              label={m.label}
              value={m.value}
              status={m.status as "ok" | "warn" | "down"}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
