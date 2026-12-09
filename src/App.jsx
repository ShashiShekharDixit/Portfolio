import Cursor         from "./components/Cursor.jsx";
import Navbar         from "./components/Navbar.jsx";
import LiveClock      from "./components/LiveClock.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import Hero           from "./components/Hero.jsx";
import Marquee        from "./components/Marquee.jsx";
import About          from "./components/About.jsx";
import Experience     from "./components/Experience.jsx";
import Projects       from "./components/Projects.jsx";
import Skills         from "./components/Skills.jsx";
import CodingProfiles from "./components/CodingProfiles.jsx";
import WhyHireMe      from "./components/WhyHireMe.jsx";
import MessageDraft from "./components/MessageDraft.jsx";
import Now from "./components/Now.jsx";
import CommandPalette from "./components/CommandPalette.jsx";
import Contact        from "./components/Contact.jsx";
import Footer         from "./components/Footer.jsx";
import Chatbot        from "./components/Chatbot.jsx";
import { useEffect, useState } from "react";
import useScrollReveal from "./hooks/useScrollReveal.js";
import useFx from "./hooks/useFx.js";

const Divider = () => <div className="divider" />;

export default function App() {
  useScrollReveal();
  useFx();
  const [pal, setPal] = useState(false);
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPal((v) => !v); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Fixed chrome */}
      <div className="v4-aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="noise" />
      <Cursor />
      <ScrollProgress />
      <Navbar onPalette={() => setPal(true)} />
      <LiveClock />
      <Chatbot />
      <CommandPalette open={pal} onClose={() => setPal(false)} />

      {/* Page */}
      <main>
        <Hero />
        <Marquee />
        <Divider />
        <About />
        <Divider />
        <Projects />
        <Divider />
        <Now />
        <Divider />
        <Skills />
        <Divider />
        <Experience />
        <Divider />
        <CodingProfiles />
        <Divider />
        <WhyHireMe />
        <Divider />
        <MessageDraft />
        <Divider />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
