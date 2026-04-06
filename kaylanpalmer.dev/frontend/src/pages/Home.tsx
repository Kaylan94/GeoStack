import Hero from "../components/Hero";
import SystemStatus from "../components/SystemStatus/SystemStatus";
// import SkillsMatrix from "../components/SkillsMatrix/SkillsMatrix";
import CapabilityMatrix from "../components/SkillsMatrix/CapabilityMatrix";
import Skills from "../components/SkillsMatrix/Skills";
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
      <Skills />
      <CapabilityMatrix />
      <ArchitectureDiagram />
      <CaseContent />
      <Contact />
    </div>
  );
}
