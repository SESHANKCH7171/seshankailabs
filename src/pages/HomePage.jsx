import Home from "../components/sections/Home.jsx";
import ThreePillars from "../components/sections/ThreePillars.jsx";
import LeadIntelligence from "../components/sections/LeadIntelligence.jsx";
import About from "../components/sections/About.jsx";
import Contact from "../components/sections/Contact.jsx";

export default function HomePage() {
  return (
    <div className="relative z-10">
      <Home />
      <ThreePillars />
      <LeadIntelligence />
      <About />
      <Contact />
    </div>
  );
}
