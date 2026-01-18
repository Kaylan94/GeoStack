import Hero from "../components/Hero";
import SystemStatus from "../components/SystemStatus/SystemStatus";
import SkillsMatrix from "../components/SkillsMatrix/SkillsMatrix";
import ArchitectureDiagram from "../components/Architecture/ArchitectureDiagram";
import CaseContent from "../components/CaseStudies/CaseContent";
import Navbar from "../components/NavBar";
import Contact from "../sections/contact";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <SystemStatus />
      <SkillsMatrix />
      <ArchitectureDiagram />
      <CaseContent />
      <Contact />
    </div>
  );
}
