import { motion, useReducedMotion } from "framer-motion";
import { useMouseParallax } from "../hooks/useMouseParallax";
import LiveCoordinates from "./LiveCoordinates";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { x, y } = useMouseParallax(50);

  return (
    <section className="relative h-screen overflow-hidden bg-grid bg-twilight-900/50">
      {/* Animated grid drift */}
      <motion.div
        aria-hidden
        className="absolute inset-0"
        animate={
          prefersReducedMotion
            ? {}
            : { backgroundPosition: ["0px 0px", "40px 40px"] }
        }
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Crosshair */}
      <motion.div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={prefersReducedMotion ? {} : { x, y }}
      >
        <div className="relative w-32 h-32">
          <div className="absolute inset-y-0 left-1/2 w-px bg-accent/40" />
          <div className="absolute inset-x-0 top-1/2 h-px bg-accent/40" />
        </div>
      </motion.div>

      {/* Live coordinates */}
      <LiveCoordinates />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto max-w-5xl px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-semibold tracking-tight"
          >
            KAYLAN <span className="text-accent">PALMER</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-4 max-w-xl text-lg text-neutral-300"
          >
            Senior Geospatial & Platform Engineer
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 max-w-xl text-neutral-400"
          >
            Spatial systems, developer platforms, and AI-enabled infrastructure
            for production environments.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
