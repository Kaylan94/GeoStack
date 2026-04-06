// components/Navbar.tsx
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all ${
        scrolled
          ? "bg-black/65 backdrop-blur border-b border-white/10" 
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <span className="text-lg font-semibold tracking-wide">
          <img src="/KP-Logo.png" alt="Kaylan Palmer" className="h-10 w-auto" />
        </span>

        <div className="space-x-6 text-sm text-white/80">
          <a href="#systems" className="hover:text-white">
            Systems
          </a>
          <a href="#work" className="hover:text-white">
            Work
          </a>
          <a href="#ai" className="hover:text-white">
            AI
          </a>
          <a href="#contact" className="hover:text-white">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
