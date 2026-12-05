import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import ScrollProgress from "./components/common/ScrollProgress";

import Hero from "./components/sections/Hero";
import Stats from "./components/sections/Stats";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Skills from "./components/sections/Skills";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import SiteMeta from "./components/common/SiteMeta";

function App() {
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="overflow-x-clip bg-[#f7f5ef]">
        <SiteMeta />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-[#292923] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white focus:outline-none focus:ring-2 focus:ring-[#b66043] focus:ring-offset-2 focus:ring-offset-[#f7f5ef]"
        >
          Skip to content
        </a>
        <ScrollProgress />

        <Navbar />

        <main id="main">
          <Hero />
          <Stats />
          <Projects />
          <Experience />
          <About />
          <Skills />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
