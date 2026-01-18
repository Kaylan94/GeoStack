import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-grid">
      {/* Crosshair */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="relative w-32 h-32">
          <div className="absolute inset-y-0 left-1/2 w-px bg-accent/40" />
          <div className="absolute inset-x-0 top-1/2 h-px bg-accent/40" />
        </div>
      </div>

      {/* Animated coordinate text */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="absolute top-8 right-8 font-mono text-xs text-accent/70"
      >
        <div>LAT: -25.878034</div>
        <div>LON: 28.177339</div>
        <div>EPSG: 4326</div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl text-center"
          >
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-6xl font-bold leading-tight"
            >
              KAYLAN <span className="text-accent">PALMER</span>
              {/* <br /> */}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-6 max-w-xl text-lg text-neutral-400"
            >
              Fullstack Geospatial & Platform Engineer
            </motion.p>
          </motion.div>
          {/* <br />
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 space-y-2 text-neutral-400"
          >
            <li>• Reverse geocoding & spatial APIs at scale</li>
            <li>• PostGIS, tiles, routing & proxies</li>
            <li>• AI-integrated backend systems</li>
          </motion.ul> */}
        </div>
      </div>
    </section>
  );
}
