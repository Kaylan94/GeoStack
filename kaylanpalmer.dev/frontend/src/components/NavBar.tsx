// components/Navbar.tsx
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const profileClick = () => {
    // curl "http://localhost:4000/api/profile"
    // {"id":"150d2d22-3924-40dc-a4af-1a8a9f9b450a","name":"Kaylan Palmer","title":"Senior Full-Stack & Geospatial Software Engineer","location":"Remote / Africa & EU","summary":"Senior full-stack engineer specialising in geospatial systems, cloud-native architectures, and developer platforms. Proven experience delivering large-scale location intelligence solutions, reverse geocoding engines, proxy infrastructure, and DevOps automation for enterprise and public-sector clients. Strong focus on reliability, performance, and pragmatic AI integration.","availability":"Open to consulting engagements and strategic collaborations","created_at":"2026-03-14T13:25:30.929Z","updated_at":"2026-03-14T13:25:30.929Z"}
    fetch("http://localhost:4000/api/profile")
      .then((res) => res.json())
      .then((data) => {
        window.alert(
          `Name: ${data.name}\nTitle: ${data.title}\nLocation: ${data.location}\n\nSummary: ${data.summary}\n\nAvailability: ${data.availability}`,
        );
      })
      .catch((err) => console.error("Error fetching profile:", err));
  }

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
          {/* <img src="/KP-Logo.png" alt="Kaylan Palmer" className="h-10 w-auto" /> */}
          <button 
            onClick={profileClick} 
            className="ml-2 text-sm text-neutral-400 hover:text-white transition-colors"
            style={{
              cursor: "pointer",
              border: "1px solid turquoise /50",
              padding: "4px 8px",
              borderRadius: "4px"
            }}
          >
            kaylanpalmer.dev
          </button>
        </span>

        <div className="space-x-6 text-sm text-white/80">
          {/* <a href="#systems" className="hover:text-white">
            Systems
          </a>
          <a href="#work" className="hover:text-white">
            Work
          </a> */}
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
