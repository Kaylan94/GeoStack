import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LiveCoordinates() {
  const [lat, setLat] = useState(-25.878034);
  const [lon, setLon] = useState(28.177339);

  useEffect(() => {
    const id = setInterval(() => {
      setLat((v) => +(v + (Math.random() - 0.5) * 0.00001).toFixed(6));
      setLon((v) => +(v + (Math.random() - 0.5) * 0.00001).toFixed(6));
    }, 1200);

    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute top-14 right-8 font-mono text-xs text-accent/70"
    >
      <div>LAT: {lat}</div>
      <div>LON: {lon}</div>
      <div>EPSG: 4326</div>
    </motion.div>
  );
}
