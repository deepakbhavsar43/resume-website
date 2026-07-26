import { useCallback } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import About from "@/components/sections/About";
import CaseStudies from "@/components/sections/CaseStudies";
import Services from "@/components/sections/Services";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import { PROFILE } from "@/data/content";

export default function Home() {
  const scrollToContact = useCallback(() => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const downloadResume = useCallback(() => {
    const a = document.createElement("a");
    a.href = `/${PROFILE.resumeName}`;
    a.download = PROFILE.resumeName;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }, []);

  return (
    <div className="bg-bone grain">
      <Navbar />
      <main>
        <Hero onHire={scrollToContact} onResume={downloadResume} />
        <Marquee />
        <About />
        <CaseStudies />
        <Services onDiscuss={scrollToContact} />
        <Skills />
        <Projects />
        <Achievements />
        <Contact onResume={downloadResume} />
      </main>
      <Footer />
    </div>
  );
}
