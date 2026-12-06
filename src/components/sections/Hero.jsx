import { ArrowUpRight, Download } from "lucide-react";
import { RESUME_FILENAME, RESUME_HREF, profiles } from "../../constants/site";

function Hero() {
  return (
    <section id="top" className="portfolio-hero px-5 pb-12 pt-26 sm:px-8 sm:pb-16 lg:pt-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium">
          <p className="flex items-center gap-3 text-[#59564d]">
            <span className="h-px w-7 bg-[#984c34]" aria-hidden="true" />
            Premitha Chennupati · Bengaluru, India
          </p>
          <p className="rounded-full border border-[#d9c4b7] bg-[#f6eee6] px-3 py-1.5 text-sm leading-5 text-[#773b29]">
            Available to start immediately
          </p>
        </div>
        <h1 className="max-w-[20ch] text-balance font-serif text-[clamp(2.25rem,6vw,5rem)] leading-[1.08] tracking-[-0.045em] text-[#292923]">
          Software Engineer building scalable web applications and <span className="text-[#984c34]">AI-powered products.</span>
        </h1>
        <div className="mt-7 grid gap-4 border-t border-[#ded9ce] pt-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-8">
          <p className="max-w-[65ch] text-base leading-relaxed text-[#524d45] sm:text-lg">
            Around two years at Peoplebox.ai building production interfaces with React, JavaScript, and TypeScript. My projects extend across the stack with Python, FastAPI, Node.js, SQL, and AI-assisted test automation.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-base font-medium text-[#59564d]">
            <a href={profiles.github} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-1.5 underline-offset-4 hover:text-[#984c34] hover:underline">GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href={profiles.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-1.5 underline-offset-4 hover:text-[#984c34] hover:underline">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="mt-6 grid justify-start gap-3 min-[380px]:flex min-[380px]:flex-wrap">
          <a href="#work" className="portfolio-action justify-center rounded-full bg-[#984c34] px-5 font-semibold text-white hover:bg-[#773b29]">
            View projects <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href={RESUME_HREF} download={RESUME_FILENAME} className="portfolio-action justify-center rounded-full border border-[#cfc7b9] px-5 font-medium text-[#292923] hover:bg-[#eeeae1]">
            <Download size={16} aria-hidden="true" /> Download resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
