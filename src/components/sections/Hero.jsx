import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, FileText, FlaskConical, ListChecks, ScanLine } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { RESUME_FILENAME, RESUME_HREF } from "../../constants/site";

const workflow = [
  {
    label: "Requirement",
    icon: FileText,
    title: "Join a queue remotely",
    description: "A customer can join an open queue and see their position.",
    checks: ["Queue accepts new customers", "Position appears after joining"],
  },
  {
    label: "Test case",
    icon: ListChecks,
    title: "Join an open queue",
    description: "Given an open queue, select Join and confirm the request.",
    checks: ["Confirmation is visible", "Queue position is displayed"],
  },
  {
    label: "Review",
    icon: ScanLine,
    title: "Check the result",
    description: "Compare the observed result with both expected outcomes.",
    checks: ["Review the confirmation", "Verify the displayed position"],
  },
];

function WorkflowDemo() {
  const [step, setStep] = useState(0);
  const active = workflow[step];
  const Icon = active.icon;

  return (
    <aside aria-labelledby="workflow-title" className="portfolio-workflow relative isolate overflow-hidden rounded-[1.75rem] border border-[#4b453d] bg-[#272520] p-4 text-[#f7f5ef] shadow-[0_20px_50px_-28px_#43382e] sm:p-6">
      <div className="relative mb-5">
        <h2 id="workflow-title" className="flex items-center gap-2 text-sm font-semibold">
          <FlaskConical size={17} aria-hidden="true" className="text-[#efb393]" />
          Test workflow demo
        </h2>
      </div>
      <div aria-label="Workflow steps" className="relative grid grid-cols-3 gap-1 rounded-xl bg-[#1f1d19] p-1" role="group">
        {workflow.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === step}
            aria-controls="workflow-example"
            onClick={() => setStep(index)}
            className={`min-h-10 rounded-lg px-1 text-xs font-medium transition-colors ${
              index === step ? "bg-[#f2e5da] text-[#34251f]" : "text-[#e7ded4] hover:bg-white/10"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div id="workflow-example" aria-live="polite" className="relative mt-3 min-h-52 rounded-2xl border border-white/15 bg-[#332f29] p-4 sm:p-5">
        <Icon size={20} aria-hidden="true" className="mb-3 text-[#efb393]" />
        <h3 className="text-lg font-semibold">{active.title}</h3>
        <p className="mt-1 text-sm leading-6 text-[#e0d8ce]">{active.description}</p>
        <ul className="mt-4 space-y-2">
          {active.checks.map((check) => (
            <li key={check} className="flex items-center gap-2 text-xs text-[#eee7de]">
              <Check size={14} aria-hidden="true" className="shrink-0 text-[#efb393]" />
              {check}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="top" className="isolate px-5 pb-10 pt-24 sm:px-8 sm:pt-28 lg:pb-14 lg:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="min-w-0"
        >
          <p className="mb-4 text-sm font-medium text-[#69675f]">Premitha Chennupati · Bengaluru, India</p>
          <h1 className="font-serif text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.98] tracking-[-0.058em] text-[#292923]">
            Frontend engineer <span className="block italic text-[#a6533a]">for complex workflows.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-[#524d45] sm:text-lg">
            I have two years of experience building web products. At Peoplebox.ai, I work on AI-assisted goal setting, survey dashboards, and browser test automation.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href="#work" className="group inline-flex items-center gap-2 rounded-full bg-[#984c34] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#773b29]">
              View projects
              <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href={RESUME_HREF} download={RESUME_FILENAME} className="inline-flex items-center gap-2 rounded-full border border-[#d5cbbd] px-4 py-3 text-sm font-medium text-[#443a2e] hover:bg-white/60">
              <FileText size={16} aria-hidden="true" /> Resume
            </a>
            <div className="flex items-center gap-3 text-[#564637]">
              <a href="https://github.com/premithach" target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full p-2 hover:bg-white/60"><FaGithub size={19} /></a>
              <a href="https://www.linkedin.com/in/premitha/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full p-2 hover:bg-white/60"><FaLinkedinIn size={19} /></a>
            </div>
          </div>
        </motion.div>
        <WorkflowDemo />
      </div>
    </section>
  );
}

export default Hero;
