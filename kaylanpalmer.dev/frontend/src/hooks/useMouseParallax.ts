import { useEffect, useState } from "react";

export function useMouseParallax(strength = 50) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.3) * strength;
      const y = (e.clientY / innerHeight - 0.3) * strength;
      setOffset({ x, y });
    };

    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [strength]);

  return offset;
}
