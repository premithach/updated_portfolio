import { ArrowUpRight, Download, Mail } from "lucide-react";
import { RESUME_FILENAME, RESUME_HREF } from "../../constants/site";

function Hero() {
  return (
    <section id="top" className="px-5 pb-10 pt-28 sm:px-8 lg:pb-14 lg:pt-36">
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-sm font-medium text-[#69675f]">Premitha Chennupati · Bengaluru, India</p>
        <h1 className="max-w-4xl font-serif text-[clamp(2.65rem,6vw,5.25rem)] leading-[1.02] tracking-[-0.055em] text-[#292923]">
          Software engineer building <span className="text-[#984c34]">web and AI applications.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-[#524d45] sm:text-lg">
          I have about two years of experience at Peoplebox.ai, building production interfaces with React and TypeScript. My projects extend into full-stack development with Python, FastAPI, Node.js, and SQL, including AI-assisted test automation.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-[#984c34] px-5 py-3 text-sm font-semibold text-white hover:bg-[#773b29]">
            View projects <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href={RESUME_HREF} download={RESUME_FILENAME} className="inline-flex items-center gap-2 rounded-full border border-[#cfc7b9] px-4 py-3 text-sm font-medium text-[#292923] hover:bg-[#eeeae1]">
            <Download size={16} aria-hidden="true" /> Download resume
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-[#292923] hover:bg-[#eeeae1]">
            <Mail size={16} aria-hidden="true" /> Contact
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
