import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { RESUME_FILENAME, RESUME_HREF, profiles } from "../../constants/site";
import WorkExplorer from "./WorkExplorer";

function Hero() {
  return (
    <section id="top" className="portfolio-hero px-5 pb-10 pt-26 sm:px-8 sm:pb-16 lg:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-10">
        <div className="min-w-0">
          <p className="mb-4 flex w-fit items-center gap-2 rounded-full border border-[#425244] bg-[#162018] px-3 py-1.5 text-sm text-[#d5f781]">
            <span className="size-1.5 rounded-full bg-[#c9f66f]" aria-hidden="true" />
            Available to start immediately
          </p>
          <h1 className="font-display text-[clamp(2.65rem,6.3vw,6rem)] font-bold leading-[0.95] tracking-[-0.075em] text-[#edf1e8]">
            Premitha<br className="hidden sm:block" /> Chennupati
          </h1>
          <p className="mt-5 max-w-[32ch] font-display text-xl font-medium leading-snug text-[#d5f781] sm:text-[1.65rem]">
            Software engineer building web applications and AI-powered products.
          </p>
          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[#bdc8bd]">
            Around two years at Peoplebox.ai building production interfaces with React and TypeScript. Across the stack, I build with Python, FastAPI, Node.js, and SQL.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#work" className="portfolio-action justify-center rounded-lg bg-[#c9f66f] px-4 font-bold text-[#172009] hover:bg-[#e0ff96]">
              View projects <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a href={RESUME_HREF} download={RESUME_FILENAME} className="portfolio-action justify-center rounded-lg border border-[#536653] bg-[#18231a] px-4 font-semibold text-[#edf1e8] hover:bg-[#253521]">
              <Download size={16} aria-hidden="true" /> Download resume
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-[#354438] pt-3 text-sm text-[#bdc8bd]">
            <span>Bengaluru, India</span>
            <a href={profiles.github} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-1.5 hover:text-[#c9f66f]">GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
            <a href={profiles.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-1.5 hover:text-[#c9f66f]">LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a>
          </div>
        </div>
        <WorkExplorer />
      </div>
    </section>
  );
}

export default Hero;
