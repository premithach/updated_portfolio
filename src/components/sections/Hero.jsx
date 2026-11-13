import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { RESUME_FILENAME, RESUME_HREF } from "../../constants/site";

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-10 pt-28 sm:px-8 sm:pt-32 lg:px-10 lg:pb-12 lg:pt-36">
      <div className="mx-auto max-w-6xl">
        <div>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-7 flex items-center gap-3 text-sm text-[#68655f]">
            <span className="h-px w-8 bg-[#c56b4b]" /> Frontend engineer · Bengaluru, India
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.08 }} className="max-w-5xl font-serif text-5xl leading-[1.04] tracking-[-0.045em] text-[#292923] sm:text-6xl lg:text-7xl">
            Hello, I’m Premitha. <span className="text-[#b66043]">I make the web feel a little simpler.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.2 }} className="mt-5 max-w-2xl text-base leading-7 text-[#69675f] sm:text-lg">
            At Peoplebox, I build features that make goal-setting, feedback, and reviews easier for teams.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#work" className="group inline-flex items-center gap-2 rounded-full bg-[#b66043] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#984c34]">See what I’ve made <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a>
            <a
              href="mailto:premithachennupati@gmail.com"
              className="text-sm text-[#55544e] underline decoration-[#c8c1b5] underline-offset-4 hover:text-[#b66043]"
            >
              Say hello
            </a>
            <a
              href={RESUME_HREF}
              download={RESUME_FILENAME}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#4c4a43] transition-colors hover:text-[#b66043]"
            >
              <FileText size={15} className="text-[#b66043]" />
              View resume
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </motion.div>
          <div className="mt-10 flex items-center gap-4 text-[#79766d]">
            <a href="https://github.com/premithach" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-[#b66043]"><FaGithub size={17} /></a>
            <a href="https://www.linkedin.com/in/premitha/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-[#b66043]"><FaLinkedinIn size={17} /></a>
            <span className="h-px w-9 bg-[#d7d1c5]" />
            <span className="text-xs">Currently at Peoplebox.ai</span>
          </div>
        </div>
      </div>
      <a href="#work" className="mx-auto mt-14 hidden w-fit items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#8a867b] lg:flex">A few things I’ve worked on <ArrowDown size={14} /></a>
    </section>
  );
}

export default Hero;
