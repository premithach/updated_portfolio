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
  return (
    <div id="top" className="overflow-x-hidden bg-[#08090A]">
      <ScrollProgress />

      <Navbar />

      <main>
        <Hero />
        <Stats />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
    </div>
  );
}

export default App;
