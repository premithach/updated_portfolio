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

function App() {
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="overflow-x-clip bg-page">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-action-fill focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-action-ink focus:outline-none focus:ring-2 focus:ring-signal focus:ring-offset-2 focus:ring-offset-page"
        >
          Skip to content
        </a>
        <ScrollProgress />

        <Navbar />

        <main id="main" tabIndex={-1}>
          <Hero />
          <Projects />
          <div className="mx-auto grid max-w-[76rem] gap-5 px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
            <Experience />
            <Stats />
          </div>
          <div className="mx-auto grid max-w-[76rem] gap-5 px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start">
            <About />
            <Skills />
          </div>
          <Contact />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
