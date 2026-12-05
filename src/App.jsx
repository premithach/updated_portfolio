import { useEffect, useState } from "react";
import Navbar from "./components/layout/Navbar";
import ScrollProgress from "./components/common/ScrollProgress";

import Hero from "./components/sections/Hero";
import Stats from "./components/sections/Stats";
import WorkShowcase from "./components/sections/WorkShowcase";
import Skills from "./components/sections/Skills";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import SiteMeta from "./components/common/SiteMeta";

import { EXPERIENCE_LINK, PROJECTS_LINK } from "./constants/pages";

function App() {
  const [activeWork, setActiveWork] = useState(() =>
    window.location.hash === EXPERIENCE_LINK ? EXPERIENCE_LINK : PROJECTS_LINK,
  );

  useEffect(() => {
    function syncWorkView() {
      const hash = window.location.hash;
      if (hash === PROJECTS_LINK || hash === EXPERIENCE_LINK) setActiveWork(hash);
      if (!hash || hash === "#work-showcase") setActiveWork(PROJECTS_LINK);
    }

    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
    window.addEventListener("hashchange", syncWorkView);
    return () => window.removeEventListener("hashchange", syncWorkView);
  }, []);

  return (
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
        <WorkShowcase activeWork={activeWork} />
        <About />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default App;
