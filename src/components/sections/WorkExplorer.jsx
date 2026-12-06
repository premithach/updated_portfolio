import { useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Boxes, Braces, Database, GitBranch, Layers3, ListChecks, Monitor, Network, Sparkles } from "lucide-react";

const views = [
  {
    id: "frontend",
    label: "Frontend",
    icon: Monitor,
    title: "Production interfaces",
    source: "Peoplebox.ai",
    steps: [
      { icon: Layers3, label: "Reusable UI", detail: "React and TypeScript" },
      { icon: Network, label: "Product data", detail: "REST APIs across Goals, Reviews, and Surveys" },
      { icon: ListChecks, label: "Browser checks", detail: "Playwright QA automation" },
    ],
    href: "#experience",
    action: "See Peoplebox experience",
  },
  {
    id: "full-stack",
    label: "Full stack",
    icon: Boxes,
    title: "A queue you can join remotely",
    source: "QueueLess",
    steps: [
      { icon: Monitor, label: "Customer interface", detail: "Find a service and join a queue" },
      { icon: Braces, label: "Application API", detail: "Node.js handles queue and token workflows" },
      { icon: Database, label: "Persistent state", detail: "MySQL stores queue and token data" },
    ],
    href: "#project-queueless",
    action: "Explore QueueLess",
  },
  {
    id: "ai",
    label: "AI",
    icon: Sparkles,
    title: "From requirements to tests",
    source: "AI Test Automation · In development",
    steps: [
      { icon: Braces, label: "Available foundation", detail: "React frontend and FastAPI backend" },
      { icon: Sparkles, label: "Generation in development", detail: "Draft test cases and Playwright scripts" },
      { icon: GitBranch, label: "Validation pending", detail: "Isolated Docker execution in a real environment" },
    ],
    href: "#project-test-automation",
    action: "See project status",
  },
];

function WorkExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);

  function handleTabKey(event, index) {
    const next = {
      ArrowLeft: (index + views.length - 1) % views.length,
      ArrowRight: (index + 1) % views.length,
      Home: 0,
      End: views.length - 1,
    }[event.key];

    if (next === undefined) return;

    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <aside aria-labelledby="explorer-heading" className="work-explorer isolate min-w-0 rounded-[1.75rem] border border-[#354239] bg-[#131a15] p-3 text-[#f1f5eb] shadow-[0_22px_55px_-30px_#050805] sm:p-5">
      <div className="relative mb-4 flex items-center gap-2 px-1 pt-1">
        <span className="size-2 rounded-full bg-[#c9f66f]" aria-hidden="true" />
        <h2 id="explorer-heading" className="text-sm font-semibold">Explore my work</h2>
      </div>

      <div role="tablist" aria-labelledby="explorer-heading" className="relative grid grid-cols-3 gap-1 rounded-xl border border-[#3d4b3e] bg-[#101611] p-1">
        {views.map(({ id, label, icon: Icon }, index) => (
          <button
            key={id}
            id={`explorer-tab-${id}`}
            ref={(node) => { tabRefs.current[index] = node; }}
            type="button"
            role="tab"
            aria-selected={activeIndex === index}
            aria-controls={`explorer-panel-${id}`}
            tabIndex={activeIndex === index ? 0 : -1}
            onClick={() => setActiveIndex(index)}
            onKeyDown={(event) => handleTabKey(event, index)}
            className={`flex min-h-11 items-center justify-center gap-1.5 rounded-lg px-1 text-sm font-medium transition-colors focus-visible:outline-[#d5f781] ${
              activeIndex === index ? "bg-[#c9f66f] text-[#172009]" : "text-[#d0ddce] hover:bg-white/10"
            }`}
          >
            <Icon size={15} className="hidden shrink-0 min-[380px]:block" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      <div className="relative mt-3 grid">
        {views.map(({ id, title, source, steps, href, action }, index) => (
          <div
            key={id}
            id={`explorer-panel-${id}`}
            role="tabpanel"
            aria-labelledby={`explorer-tab-${id}`}
            inert={activeIndex !== index}
            tabIndex={activeIndex === index ? 0 : -1}
            className={`col-start-1 row-start-1 grid grid-rows-[auto_1fr_auto] gap-4 rounded-xl border border-[#37473a] bg-[#18221a] p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d5f781] sm:p-4 ${
              activeIndex === index ? "work-explorer-panel" : "invisible"
            }`}
          >
            <div>
              <p className="text-sm font-medium text-[#d5f781]">{source}</p>
              <h3 className="mt-1 font-display text-2xl leading-tight tracking-tight sm:text-[1.75rem]">{title}</h3>
            </div>

            <ol className="grid content-start gap-1">
              {steps.map(({ icon: Icon, label, detail }, stepIndex) => (
                <li key={label}>
                  {stepIndex > 0 && <ArrowDown size={12} className="my-0.5 ml-[1.125rem] text-[#96b389]" aria-hidden="true" />}
                  <div className="flex items-start gap-2.5 rounded-lg border border-[#37473a] bg-[#131a15] px-2.5 py-2">
                    <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-md bg-[#27351c] text-[#d5f781]">
                      <Icon size={15} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold leading-5">{label}</p>
                      <p className="text-sm leading-5 text-[#c3cfc1]">{detail}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            <a href={href} className="inline-flex min-h-10 w-fit items-center gap-2 text-sm font-semibold text-[#ddfbac] underline-offset-4 hover:underline focus-visible:outline-[#d5f781]">
              {action} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        ))}
      </div>
    </aside>
  );
}

export default WorkExplorer;
