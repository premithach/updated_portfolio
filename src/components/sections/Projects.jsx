import { useRef, useState } from "react";
import { useModalA11y } from "../../hooks/useModalA11y";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Clock3,
  MapPin,
  Search,
  Users,
  Package,
  Leaf,
  X,
  GitBranch,
  Target,
  BarChart3,
  BriefcaseBusiness,
  Sparkles,
  ShoppingCart,
  Refrigerator,
  UtensilsCrossed,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { SiGithub } from "react-icons/si";

const previewFrameClass =
  "flex w-full flex-col overflow-hidden rounded-2xl border border-[#354438] bg-[#151e17] shadow-sm";

function ProjectBrowserFrame({ siteUrl, children }) {
  return (
    <div className={previewFrameClass}>
      <div className="flex shrink-0 items-center justify-between border-b border-[#354438] px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#637363]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#637363]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#637363]" />
        </div>
        <div className="hidden max-w-[min(100%,16rem)] truncate rounded-md border border-[#354438] bg-[#151e17] px-6 py-1 text-xs text-[#bdc8bd] sm:block">
          {siteUrl}
        </div>
        <div className="w-10 shrink-0" />
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden p-5 sm:p-6">
        {children}
      </div>
    </div>
  );
}

/* ---------------------------------------------
   QueueLess Preview
--------------------------------------------- */

function QueueLessPreview() {
  return (
    <ProjectBrowserFrame siteUrl="queueless-seven-puce.vercel.app">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-sm font-bold text-[#edf1e8]">
            Queue<span className="text-[#c9f66f]">Less</span>
          </div>
          <div className="hidden items-center gap-4 text-xs text-[#bdc8bd] sm:flex">
            <span>Discover</span>
            <span>My Queues</span>
            <span>History</span>
          </div>
          <div className="h-7 w-7 rounded-full bg-[#c9f66f]/20" />
        </div>

        <div className="mb-3">
          <p className="text-xs uppercase tracking-[0.18em] text-[#c9f66f]">
            Find services nearby
          </p>
          <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[#edf1e8] sm:text-xl">
            Skip the wait. Join the queue remotely.
          </h3>
        </div>

        <div className="mb-3 flex items-center gap-2 rounded-xl border border-[#354438] bg-[#151e17] px-3 py-2.5">
          <Search size={14} className="text-[#bdc8bd]" />
          <span className="text-xs text-[#bdc8bd]">
            Search hospitals, salons, restaurants...
          </span>
        </div>

        <div className="mb-3 flex items-center gap-2 text-xs text-[#bdc8bd]">
          <MapPin size={12} className="text-[#c9f66f]" />
          Nearby services
        </div>

        <div className="grid flex-1 gap-2 sm:grid-cols-2">
          <ServiceCard
            title="Apollo Hospital"
            category="Hospital"
            people="12 people waiting"
            wait="~25 min"
          />
          <ServiceCard
            title="Lakme Salon"
            category="Salon"
            people="4 people waiting"
            wait="~10 min"
          />
        </div>
    </ProjectBrowserFrame>
  );
}

function ServiceCard({ title, category, people, wait }) {
  return (
    <div className="rounded-xl border border-[#354438] bg-[#151e17] p-4 transition-colors duration-300 hover:border-[#c9f66f]/30">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h4 className="text-xs font-medium text-[#edf1e8]">{title}</h4>
          <p className="mt-1 text-xs text-[#bdc8bd]">{category}</p>
        </div>
        <span className="rounded-full bg-[#202b22] px-2 py-1 text-xs text-[#d1dbc9]">
          Open
        </span>
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-xs text-[#bdc8bd]">
          <Users size={11} />
          {people}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-[#bdc8bd]">
          <Clock3 size={11} />
          {wait}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------
   ApplyFlow Preview
--------------------------------------------- */

function ApplyFlowPreview() {
  return (
    <ProjectBrowserFrame siteUrl="ApplyFlow · in progress">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#c9f66f]">
              Dashboard
            </p>

            <h3 className="mt-1.5 text-lg font-semibold text-[#edf1e8] sm:text-xl">
              Job applications
            </h3>
          </div>

          <div className="rounded-lg border border-[#c9f66f]/20 bg-[#c9f66f]/10 px-2.5 py-1.5 text-xs text-[#d5f781]">
            12 active
          </div>
        </div>

        <div className="mb-3 grid grid-cols-3 gap-2">
          <MiniStat label="Applied" value="24" />
          <MiniStat label="Interviews" value="6" />
          <MiniStat label="Offers" value="2" />
        </div>

        <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-[#354438] bg-[#202b22] p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs text-[#bdc8bd]">
              Application pipeline
            </span>

            <BriefcaseBusiness size={13} className="text-[#c9f66f]" />
          </div>

          <div className="space-y-1.5">
            <PipelineRow
              company="Frontend Engineer"
              companyName="Acme"
              stage="Interview"
            />
            <PipelineRow
              company="React Developer"
              companyName="Nova"
              stage="Applied"
            />
            <PipelineRow
              company="Software Engineer"
              companyName="Orbit"
              stage="Offer"
            />
          </div>
        </div>
    </ProjectBrowserFrame>
  );
}

function PantryPreview() {
  const items = [
    { name: "Spinach", detail: "Veggies · 1 bunch", status: "In 3 days", urgent: true, icon: Leaf },
    { name: "Milk", detail: "Dairy · 2 pcs", status: "Nov 16", icon: Package },
    { name: "Olive oil", detail: "Cupboard · 2 pcs", status: "Nov 30", icon: Package },
  ];

  return (
    <ProjectBrowserFrame siteUrl="pantry-at-home.vercel.app">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#c9f66f]">
              Your kitchen
            </p>
            <h3 className="mt-1.5 text-lg font-semibold text-[#edf1e8] sm:text-xl">
              At a glance
            </h3>
          </div>
          <span className="rounded-full border border-[#354438] bg-[#101612] px-3 py-1 text-xs text-[#a9b8ac]">
            7 items
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          <MiniStat label="In pantry" value="7" />
          <MiniStat label="Use soon" value="3" />
          <MiniStat label="Fresh" value="57%" />
        </div>

        <div className="mt-3 min-h-0 flex-1 space-y-1.5 overflow-hidden">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className="flex items-center gap-3 rounded-xl border border-[#354438] bg-[#101612] px-3 py-3"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#202b22] text-[#d5f781]">
                  <Icon size={16} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-[#edf1e8]">{item.name}</p>
                  <p className="mt-0.5 text-xs text-[#bdc8bd]">{item.detail}</p>
                </div>
                <span
                  className={`text-xs ${item.urgent ? "text-[#d5f781]" : "text-[#a9b8ac]"}`}
                >
                  {item.status}
                </span>
              </div>
            );
          })}
        </div>
    </ProjectBrowserFrame>
  );
}

function MiniStat({ label, value }) {
  return (
    <div className="rounded-xl border border-[#354438] bg-[#151e17] p-3">
      <p className="text-lg font-semibold text-[#edf1e8]">{value}</p>

      <p className="mt-1 text-xs text-[#bdc8bd]">{label}</p>
    </div>
  );
}

function PipelineRow({ company, companyName, stage }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-white/5 bg-[#202b22] px-3 py-2.5">
      <div>
        <p className="text-xs font-medium text-[#edf1e8]">{company}</p>

        <p className="mt-0.5 text-xs text-[#bdc8bd]">{companyName}</p>
      </div>

      <span className="rounded-full bg-[#c9f66f]/10 px-2 py-1 text-xs text-[#d5f781]">
        {stage}
      </span>
    </div>
  );
}

const projectPrimaryAction =
  "portfolio-action group/link rounded-full bg-[#c9f66f] px-3.5 font-semibold text-[#172009] transition-colors hover:bg-[#e0ff96]";
const projectSecondaryAction =
  "portfolio-action rounded-xl border border-[#354438] px-3.5 font-semibold text-[#edf1e8] transition-colors hover:border-[#c9f66f]/30 hover:bg-[#c9f66f]/5";

function ProjectStatusBadge({ status }) {
  if (status === "live") {
    return (
      <span className="rounded-full bg-[#202b22] px-2.5 py-1 text-sm font-medium leading-5 text-[#d1dbc9]">
        Live
      </span>
    );
  }

  return (
    <span className="rounded-full bg-[#c9f66f]/10 px-2.5 py-1 text-sm font-medium leading-5 text-[#d5f781]">
      In progress
    </span>
  );
}

const testAutomationProject = {
  title: "AI-Powered Test Automation Platform",
  status: "in-progress",
  tagline: "React and FastAPI foundation for a QA automation workflow.",
  description:
    "Manual QA takes time to translate requirements into coverage. The public repository contains a React frontend and FastAPI backend foundation. The planned workflow uses the OpenAI API to draft test cases and generate Playwright scripts for review.",
  technologies: ["React", "JavaScript", "Python", "FastAPI"],
  plannedTechnologies: "OpenAI API, PostgreSQL, Playwright, Docker, TanStack AI, AG-UI",
  githubUrl: "https://github.com/premithach/ai-powered-test-automation-platform",
};

const testAutomationFeatures = [
  {
    icon: Sparkles,
    title: "Requirements to test cases",
    status: "In development",
    description: "Draft positive, negative, boundary, and edge cases from software requirements.",
  },
  {
    icon: Users,
    title: "Human review and approval",
    status: "Implementation unverified",
    description: "The planned workflow calls for a reviewer to approve cases before script generation.",
  },
  {
    icon: GitBranch,
    title: "AI-generated Playwright scripts",
    status: "In development",
    description: "Use approved cases and application context from GitHub to generate Playwright scripts.",
  },
  {
    icon: Package,
    title: "Isolated Docker test runs",
    status: "Real environment validation pending",
    description: "Isolated execution is part of the design. The public repository does not contain a Docker runner or end-to-end run evidence.",
  },
];

function TestAutomationPreview() {
  return (
    <ProjectBrowserFrame siteUrl="Test automation workflow">
      <div className="grid gap-2">
        {testAutomationFeatures.map(({ icon: Icon, title }) => (
          <div key={title} className="flex items-center gap-3 rounded-xl border border-[#354438] bg-[#101612] px-4 py-4">
            <Icon size={18} aria-hidden="true" className="shrink-0 text-[#d5f781]" />
            <span className="text-sm font-medium text-[#edf1e8]">{title}</span>
          </div>
        ))}
      </div>
    </ProjectBrowserFrame>
  );
}

function ProjectWorkflow({ title, steps, featured }) {
  return (
    <figure className={`min-w-0 overflow-hidden rounded-xl border border-[#344539] bg-[#172019] ${featured ? "self-start lg:col-start-2 lg:row-span-2 lg:row-start-1" : "self-stretch"}`}>
      <figcaption className="border-b border-[#344539] bg-[#202d22] px-4 py-3 text-sm font-semibold leading-5 text-[#d8e0d5]">{title}</figcaption>
      <ol className="grid gap-2 p-3 sm:p-4">
        {steps.map(({ label, status }) => (
          <li key={label} className={`grid gap-1 rounded-lg border border-[#354539] bg-[#141d16] px-3 py-2.5 text-sm leading-5 ${status ? "sm:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] sm:items-start sm:gap-3" : ""}`}>
            <span className="flex items-baseline gap-2 font-medium text-[#edf1e8]">
              <span className="relative -top-0.5 size-1.5 shrink-0 rounded-full bg-[#c9f66f]" aria-hidden="true" />
              {label}
            </span>
            {status && <span className="pl-3.5 text-[#bdc8bd] sm:pl-0 sm:text-right">{status}</span>}
          </li>
        ))}
      </ol>
    </figure>
  );
}

function ProjectCard({
  id,
  title,
  icon: Icon,
  status,
  tagline,
  description,
  technologies,
  liveDemoUrl,
  githubUrl,
  onViewProject,
  workflow,
  plannedTechnologies,
  featured = false,
}) {
  return (
    <article id={id} className={`grid min-w-0 scroll-mt-2 gap-5 rounded-xl border bg-[#141d16] p-4 transition-[border-color,box-shadow] hover:border-[#758c69] hover:shadow-sm focus-within:border-[#718e60] sm:p-5 ${
      featured ? "featured-project border-[#617b54] md:col-span-2 lg:col-span-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-7 lg:p-7" : "border-[#354438] md:row-span-4 md:grid-rows-subgrid"
    }`}>
      <div className="min-w-0">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="grid size-9 place-items-center rounded-lg border border-[#405538] bg-[#243221] text-[#c9f66f]">
            <Icon size={17} aria-hidden="true" />
          </span>
          <ProjectStatusBadge status={status} />
        </div>
        <h3 className={`font-display tracking-tight text-[#edf1e8] ${featured ? "text-3xl leading-tight sm:text-4xl" : "text-[1.75rem] leading-tight"}`}>{title}</h3>
        <p className="mt-2 text-base font-medium leading-6 text-[#d8e0d5]">{tagline}</p>
        <p className="mt-3 text-base leading-relaxed text-[#bdc8bd]">{description}</p>
      </div>

      <ProjectWorkflow {...workflow} featured={featured} />

      <div className={`flex min-w-0 flex-col gap-4 ${featured ? "lg:col-start-1 lg:row-start-2" : "md:contents"}`}>
        <div>
          <ul aria-label="Technology stack" className="flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <li key={technology} className="rounded-md border border-[#405538] bg-[#18221b] px-2.5 py-1 font-mono text-xs leading-5 text-[#d0ddce]">
                {technology}
              </li>
            ))}
          </ul>

          {plannedTechnologies && (
            <p className="mt-3 text-sm leading-6 text-[#bdc8bd]"><strong>Planned integrations:</strong> {plannedTechnologies}</p>
          )}
        </div>
        <ProjectActionButtons
          title={title}
          liveDemoUrl={liveDemoUrl}
          onViewProject={onViewProject}
          githubUrl={githubUrl}
        />
      </div>
    </article>
  );
}

function ProjectActionButtons({ title, liveDemoUrl, onViewProject, githubUrl }) {
  return (
    <div className="flex flex-wrap items-start gap-2 self-start">
      {liveDemoUrl && (
        <a
          href={liveDemoUrl}
          aria-label={`Live demo: ${title}`}
          target="_blank"
          rel="noreferrer"
          className={projectPrimaryAction}
        >
          Live demo
          <ArrowUpRight
            size={14}
            className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
          />
        </a>
      )}

      <button type="button" onClick={onViewProject} aria-label={`View project: ${title}`} className={projectSecondaryAction}>
        View project
      </button>

      <a
        href={githubUrl}
        aria-label={`GitHub: ${title}`}
        target="_blank"
        rel="noreferrer"
        className={projectSecondaryAction}
      >
        <FaGithub size={14} />
        GitHub
      </a>
    </div>
  );
}

function ProjectModalActions({ liveDemoUrl, githubUrl }) {
  return (
    <footer className="flex shrink-0 flex-wrap gap-2 border-t border-[#354438] bg-[#18221b] px-4 py-3 sm:px-8">
      {liveDemoUrl && (
        <a
          href={liveDemoUrl}
          target="_blank"
          rel="noreferrer"
          className={projectPrimaryAction}
        >
          Live demo
          <ArrowUpRight
            size={14}
            className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
          />
        </a>
      )}

      <a
        href={githubUrl}
        target="_blank"
        rel="noreferrer"
        className={`${projectSecondaryAction} group`}
      >
        <FaGithub size={14} />
        GitHub
        <ArrowUpRight
          size={14}
          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </a>
    </footer>
  );
}

function ProjectModalShell({ onClose, status, title, subtitle, description, children, liveDemoUrl, githubUrl, preview: Preview }) {
  const panelRef = useRef(null);
  const reducedMotion = useReducedMotion();
  useModalA11y({ isOpen: true, onClose, panelRef });

  const statusDot =
    status === "live" ? "bg-[#a9b8ac]" : "bg-[#c9f66f]";
  const statusLabel = status === "live" ? "Live" : "In progress";

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.2 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
        onClick={onClose}
      >
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: reducedMotion ? 0 : 0.25 }}
          onClick={(event) => event.stopPropagation()}
          className="flex max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-[#18221b] shadow-2xl sm:max-h-[calc(100dvh-3rem)] sm:rounded-3xl"
        >
          <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[#354438] px-4 py-2 sm:px-8">
            <div className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${statusDot}`} aria-hidden="true" />
              <span className="text-sm font-medium text-[#bdc8bd]">{statusLabel}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="flex size-11 items-center justify-center rounded-lg border border-[#354438] text-[#bdc8bd] transition-colors hover:bg-[#202d22] hover:text-[#edf1e8]"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          <div
            role="region"
            aria-label="Project details"
            tabIndex={0}
            className="min-h-0 overflow-y-auto overscroll-contain px-4 pt-5 pb-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#c9f66f] sm:px-8 sm:pt-6"
          >
            <h2
              id="project-modal-title"
              className="font-display text-3xl font-normal tracking-[-0.04em] text-[#edf1e8] sm:text-4xl"
            >
              {title}
            </h2>

            <p className="mt-2 text-base text-[#d8e0d5]">{subtitle}</p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#bdc8bd]">{description}</p>

            {children}

            <figure className="mt-6">
              <figcaption className="mb-2 text-xs font-medium text-[#a9b8ac]">Illustrative interface preview</figcaption>
              <Preview />
            </figure>
          </div>

          <ProjectModalActions liveDemoUrl={liveDemoUrl} githubUrl={githubUrl} />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ---------------------------------------------
   ApplyFlow Modal
--------------------------------------------- */

function QueueLessModal({ onClose }) {
  return (
    <ProjectModalShell
      onClose={onClose}
      status="live"
      title="QueueLess"
      subtitle="Real-time queue management platform"
      description="A full-stack platform that helps customers discover nearby services, join queues remotely, and track their live queue position while giving businesses tools to manage services, customers, and token flow."
      liveDemoUrl="https://queueless-seven-puce.vercel.app/"
      githubUrl="https://github.com/premithach/queueless"
      preview={QueueLessPreview}
    >
      <div className="mt-8">
        <p className="text-xs uppercase tracking-[0.18em] text-[#bdc8bd]">What it does</p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <FeatureItem
            icon={Users}
            title="Customer workflows"
            description="Discover services, join queues remotely, and track live position."
          />
          <FeatureItem
            icon={MapPin}
            title="Location discovery"
            description="Find nearby hospitals, salons, restaurants, and more."
          />
          <FeatureItem
            icon={Clock3}
            title="Wait-time estimates"
            description="See how many people are ahead and expected wait time."
          />
          <FeatureItem
            icon={BriefcaseBusiness}
            title="Business tools"
            description="Manage services, customers, and token flow from one place."
          />
        </div>
      </div>

      <div className="mt-8">
        <p className="text-xs uppercase tracking-[0.18em] text-[#bdc8bd]">Technology</p>

        <div className="flex flex-wrap gap-2">
          {["React", "TypeScript", "Node.js", "MySQL"].map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-[#354438] px-3 py-1.5 text-sm text-[#a9b8ac]"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </ProjectModalShell>
  );
}

function ApplyFlowModal({ onClose }) {
  return (
    <ProjectModalShell
      onClose={onClose}
      status="in-progress"
      title="ApplyFlow"
      subtitle="Skill-based job application tracker"
      description="ApplyFlow is an end-to-end job search and application management platform designed to centralize job opportunities, application stages, interviews, follow-ups, and skill-based job matching in a single workspace."
      githubUrl="https://github.com/premithach/applyflow"
      preview={ApplyFlowPreview}
    >
      <div className="mt-8">
        <p className="text-xs uppercase tracking-[0.18em] text-[#bdc8bd]">
          What I&apos;m building
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <FeatureItem
            icon={BriefcaseBusiness}
            title="Application pipeline"
            description="Track applications across different stages."
          />
          <FeatureItem
            icon={Target}
            title="Skill matching"
            description="Match candidate skills against job requirements."
          />
          <FeatureItem
            icon={BarChart3}
            title="Compatibility scoring"
            description="Prioritize opportunities based on technology fit."
          />
          <FeatureItem
            icon={GitBranch}
            title="Search & filtering"
            description="Organize opportunities using advanced filters."
          />
        </div>
      </div>

      <div className="mt-8">
        <p className="text-xs uppercase tracking-[0.18em] text-[#bdc8bd]">
          Technology
        </p>

        <div className="flex flex-wrap gap-2">
          {[
            "React",
            "JavaScript",
            "Redux Toolkit",
            "Ruby on Rails",
            "REST APIs",
            "MySQL",
          ].map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-[#354438] px-3 py-1.5 text-sm text-[#a9b8ac]"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </ProjectModalShell>
  );
}

function PantryModal({ onClose }) {
  return (
    <ProjectModalShell
      onClose={onClose}
      status="live"
      title="Pantry at Home"
      subtitle="Home kitchen inventory & meal inspiration"
      description="Pantry at Home helps you see what's in your kitchen, know what to use before it goes off, and get AI-powered recipe ideas from ingredients you already have—so everyday cooking feels a little less wasteful and a lot more doable."
      liveDemoUrl="https://pantry-at-home.vercel.app/"
      githubUrl="https://github.com/premithach/pantry-at-home"
      preview={PantryPreview}
    >
      <div className="mt-8">
        <p className="text-xs uppercase tracking-[0.18em] text-[#bdc8bd]">
          What it does
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <FeatureItem
            icon={Refrigerator}
            title="Kitchen overview"
            description="Stats for what’s in stock, what to use soon, and freshness at a glance."
          />
          <FeatureItem
            icon={UtensilsCrossed}
            title="Organized inventory"
            description="Filter by category, track quantities, storage, and use-by dates."
          />
          <FeatureItem
            icon={Sparkles}
            title="AI suggestions"
            description="Smart recipe ideas generated from the ingredients you already have on hand."
          />
          <FeatureItem
            icon={ShoppingCart}
            title="Shopping & preferences"
            description="Shopping list support and kitchen preferences in one place."
          />
        </div>
      </div>

      <div className="mt-8">
        <p className="text-xs uppercase tracking-[0.18em] text-[#bdc8bd]">
          Technology
        </p>

        <div className="flex flex-wrap gap-2">
          {["React", "JavaScript", "Node.js", "MySQL"].map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-[#354438] px-3 py-1.5 text-sm text-[#a9b8ac]"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </ProjectModalShell>
  );
}

function FeatureItem({ icon: Icon, title, description }) {
  return (
    <div className="rounded-xl border border-[#354438] bg-[#202b22] p-4">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#c9f66f]/20 bg-[#c9f66f]/5">
        <Icon size={15} className="text-[#d5f781]" />
      </div>

      <h4 className="mt-4 text-sm font-medium text-[#edf1e8]">{title}</h4>

      <p className="mt-1 text-sm leading-6 text-[#bdc8bd]">{description}</p>
    </div>
  );
}

/* ---------------------------------------------
   Projects
--------------------------------------------- */

function Projects() {
  const [showTestAutomation, setShowTestAutomation] = useState(false);
  const [showQueueLess, setShowQueueLess] = useState(false);
  const [showApplyFlow, setShowApplyFlow] = useState(false);
  const [showPantry, setShowPantry] = useState(false);

  return (
    <>
      <section
        id="work"
        aria-labelledby="projects-heading"
        className="relative border-y border-[#354438] bg-[#111914] px-5 py-9 sm:px-8 lg:py-13"
      >
        <div className="mx-auto max-w-6xl">
          <span id="work-showcase" aria-hidden="true" className="block" />
          <h2 id="projects-heading" className="mb-5 font-display text-4xl font-semibold tracking-[-0.045em] text-[#edf1e8] sm:text-5xl">
            Projects
          </h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <ProjectCard
              {...testAutomationProject}
              id="project-test-automation"
              icon={Sparkles}
              featured
              workflow={{
                title: "Test workflow · implementation status",
                steps: [
                  { label: "React and FastAPI foundation", status: "Present in public repository" },
                  ...testAutomationFeatures.map(({ title, status }) => ({ label: title, status })),
                ],
              }}
              onViewProject={() => setShowTestAutomation(true)}
            />

            <ProjectCard
              id="project-queueless"
              title="QueueLess"
              icon={Clock3}
              workflow={{ title: "Customer and business workflow", steps: [{ label: "Discover nearby services" }, { label: "Join a queue remotely" }, { label: "Track live position and wait time" }, { label: "Manage queue tokens" }] }}
              status="live"
              tagline="Real-time queue management platform."
              description="Physical queues make it hard to plan a visit. I built a React and TypeScript interface with Node.js and MySQL for nearby service discovery, remote queueing, live positions, and business token management."
              technologies={["React", "TypeScript", "Node.js", "MySQL"]}
              liveDemoUrl="https://queueless-seven-puce.vercel.app/"
              githubUrl="https://github.com/premithach/queueless"
              onViewProject={() => setShowQueueLess(true)}
            />

            <ProjectCard
              title="ApplyFlow"
              icon={BriefcaseBusiness}
              workflow={{ title: "Application workflow", steps: [{ label: "Track applications and interviews" }, { label: "Organize follow-ups" }, { label: "Compare skills to job requirements" }] }}
              status="in-progress"
              tagline="Skill-based job application tracker."
              description="Job seekers often track applications across spreadsheets and inboxes. I’m building a React and Redux Toolkit dashboard backed by Rails and MySQL for application stages, interviews and follow-ups, and skill compatibility."
              technologies={[
                "React",
                "JavaScript",
                "Redux Toolkit",
                "Ruby on Rails",
                "MySQL",
              ]}
              githubUrl="https://github.com/premithach/applyflow"
              onViewProject={() => setShowApplyFlow(true)}
            />

            <ProjectCard
              title="Pantry at Home"
              icon={Leaf}
              workflow={{ title: "Kitchen inventory workflow", steps: [{ label: "Track ingredients and use-by dates" }, { label: "Plan shopping" }, { label: "Find recipes from available food" }] }}
              status="live"
              tagline="Home kitchen inventory & meal inspiration."
              description="Food is easy to forget once it’s put away. I built a kitchen inventory dashboard with React, Node.js, and MySQL to track ingredients and use-by dates, manage shopping, and suggest recipes."
              technologies={["React", "JavaScript", "Node.js", "MySQL"]}
              liveDemoUrl="https://pantry-at-home.vercel.app/"
              githubUrl="https://github.com/premithach/pantry-at-home"
              onViewProject={() => setShowPantry(true)}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 py-5 text-sm text-[#a9b8ac]">
            <span>Want to see how this portfolio is put together?</span>
            <a href="https://github.com/premithach/updated_portfolio" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 font-medium text-[#d8e0d5] hover:text-[#c9f66f]">
              <SiGithub size={15} /> Portfolio source <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </section>

      {showTestAutomation && (
        <ProjectModalShell
          {...testAutomationProject}
          subtitle={testAutomationProject.tagline}
          preview={TestAutomationPreview}
          onClose={() => setShowTestAutomation(false)}
        >
          <p className="mt-6 text-sm font-semibold text-[#edf1e8]">Development and validation status</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {testAutomationFeatures.map(({ title, icon, status, description }) => (
              <FeatureItem key={title} title={title} icon={icon} description={`${status}. ${description}`} />
            ))}
          </div>
        </ProjectModalShell>
      )}
      {showQueueLess && (
        <QueueLessModal onClose={() => setShowQueueLess(false)} />
      )}
      {showApplyFlow && (
        <ApplyFlowModal onClose={() => setShowApplyFlow(false)} />
      )}
      {showPantry && <PantryModal onClose={() => setShowPantry(false)} />}
    </>
  );
}

export default Projects;
