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
  "flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-layer shadow-sm";

function ProjectBrowserFrame({ siteUrl, children }) {
  return (
    <div className={previewFrameClass}>
      <div className="flex shrink-0 items-center justify-between border-b border-line px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        </div>
        <div className="hidden max-w-[min(100%,16rem)] truncate rounded-md border border-line bg-layer px-6 py-1 text-xs text-body-copy sm:block">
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
          <div className="text-sm font-bold text-heading">
            Queue<span className="text-signal">Less</span>
          </div>
          <div className="hidden items-center gap-4 text-xs text-body-copy sm:flex">
            <span>Discover</span>
            <span>My Queues</span>
            <span>History</span>
          </div>
          <div className="h-7 w-7 rounded-full bg-signal/20" />
        </div>

        <div className="mb-3">
          <p className="text-xs uppercase tracking-[0.18em] text-signal">
            Find services nearby
          </p>
          <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-heading sm:text-xl">
            Skip the wait. Join the queue remotely.
          </h3>
        </div>

        <div className="mb-3 flex items-center gap-2 rounded-xl border border-line bg-layer px-3 py-2.5">
          <Search size={14} className="text-body-copy" />
          <span className="text-xs text-body-copy">
            Search hospitals, salons, restaurants...
          </span>
        </div>

        <div className="mb-3 flex items-center gap-2 text-xs text-body-copy">
          <MapPin size={12} className="text-signal" />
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
    <div className="rounded-xl border border-line bg-layer p-4 transition-colors duration-300 hover:border-signal/30">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h4 className="text-xs font-medium text-heading">{title}</h4>
          <p className="mt-1 text-xs text-body-copy">{category}</p>
        </div>
        <span className="rounded-full bg-hover-surface px-2 py-1 text-xs text-detail-copy">
          Open
        </span>
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-xs text-body-copy">
          <Users size={11} />
          {people}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-body-copy">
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
            <p className="text-xs uppercase tracking-[0.18em] text-signal">
              Dashboard
            </p>

            <h3 className="mt-1.5 text-lg font-semibold text-heading sm:text-xl">
              Job applications
            </h3>
          </div>

          <div className="rounded-lg border border-signal/20 bg-signal/10 px-2.5 py-1.5 text-xs text-signal">
            12 active
          </div>
        </div>

        <div className="mb-3 grid grid-cols-3 gap-2">
          <MiniStat label="Applied" value="24" />
          <MiniStat label="Interviews" value="6" />
          <MiniStat label="Offers" value="2" />
        </div>

        <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-line bg-hover-surface p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs text-body-copy">
              Application pipeline
            </span>

            <BriefcaseBusiness size={13} className="text-signal" />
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
            <p className="text-xs uppercase tracking-[0.18em] text-signal">
              Your kitchen
            </p>
            <h3 className="mt-1.5 text-lg font-semibold text-heading sm:text-xl">
              At a glance
            </h3>
          </div>
          <span className="rounded-full border border-line bg-page px-3 py-1 text-xs text-subtle-copy">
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
                className="flex items-center gap-3 rounded-xl border border-line bg-page px-3 py-3"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-hover-surface text-signal">
                  <Icon size={16} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-heading">{item.name}</p>
                  <p className="mt-0.5 text-xs text-body-copy">{item.detail}</p>
                </div>
                <span
                  className={`text-xs ${item.urgent ? "text-signal" : "text-subtle-copy"}`}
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
    <div className="rounded-xl border border-line bg-layer p-3">
      <p className="text-lg font-semibold text-heading">{value}</p>

      <p className="mt-1 text-xs text-body-copy">{label}</p>
    </div>
  );
}

function PipelineRow({ company, companyName, stage }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-white/5 bg-hover-surface px-3 py-2.5">
      <div>
        <p className="text-xs font-medium text-heading">{company}</p>

        <p className="mt-0.5 text-xs text-body-copy">{companyName}</p>
      </div>

      <span className="rounded-full bg-signal/10 px-2 py-1 text-xs text-signal">
        {stage}
      </span>
    </div>
  );
}

const projectPrimaryAction =
  "portfolio-action comic-control group/link rounded-full bg-action-fill px-3.5 font-semibold text-action-ink transition-colors hover:bg-action-hover";
const projectSecondaryAction =
  "portfolio-action comic-control rounded-xl border border-line px-3.5 font-semibold text-heading transition-colors hover:border-signal/30 hover:bg-signal/5";

function ProjectStatusBadge({ status }) {
  if (status === "live") {
    return (
      <span className="rounded-full bg-hover-surface px-2.5 py-1 text-sm font-medium leading-5 text-detail-copy">
        Live
      </span>
    );
  }

  return (
    <span className="rounded-full bg-signal/10 px-2.5 py-1 text-sm font-medium leading-5 text-signal">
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
          <div key={title} className="flex items-center gap-3 rounded-xl border border-line bg-page px-4 py-4">
            <Icon size={18} aria-hidden="true" className="shrink-0 text-signal" />
            <span className="text-sm font-medium text-heading">{title}</span>
          </div>
        ))}
      </div>
    </ProjectBrowserFrame>
  );
}

const queueLessProject = {
  title: "QueueLess",
  status: "live",
  tagline: "Real-time queue management platform",
  description:
    "I built and deployed QueueLess so customers can find nearby service providers, join a queue before arriving, and see their live position and estimated wait.",
  technologies: ["React", "TypeScript", "Node.js", "MySQL", "REST APIs"],
  liveDemoUrl: "https://queueless-seven-puce.vercel.app/",
  githubUrl: "https://github.com/premithach/queueless",
};

const applyFlowProject = {
  title: "ApplyFlow",
  status: "in-progress",
  tagline: "Job application management platform",
  description:
    "I’m building a workspace to organize opportunities, track application progress, and compare candidate skills with job requirements to surface gaps.",
  technologies: ["React", "JavaScript", "Redux Toolkit", "Ruby on Rails", "MySQL", "REST APIs"],
  githubUrl: "https://github.com/premithach/applyflow",
};

function WorkflowSteps({ steps }) {
  return (
    <ol className="grid content-start gap-2">
      {steps.map(({ label, status }) => (
        <li key={label} className={`grid gap-1 rounded-lg border border-line bg-panel px-3 py-2.5 text-sm leading-5 ${status ? "sm:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] sm:items-start sm:gap-3" : ""}`}>
          <span className="flex items-baseline gap-2 font-medium text-heading">
            <span className="relative -top-0.5 size-1.5 shrink-0 rounded-full bg-action-fill" aria-hidden="true" />
            {label}
          </span>
          {status && <span className="pl-3.5 text-body-copy sm:pl-0 sm:text-right">{status}</span>}
        </li>
      ))}
    </ol>
  );
}

function ProjectWorkflow({ title, steps, lanes, featured }) {
  return (
    <figure className={`min-w-0 overflow-hidden rounded-xl border-2 border-line-strong bg-well ${featured ? "self-start lg:col-start-2 lg:row-span-2 lg:row-start-1" : "self-stretch"}`}>
      <figcaption className="border-b border-line bg-hover-surface px-4 py-3 text-sm font-semibold leading-5 text-detail-copy">{title}</figcaption>
      {lanes ? (
        <div className="grid gap-3 p-3 min-[430px]:grid-cols-2 sm:p-4">
          {lanes.map(({ label, icon: Icon, steps: laneSteps }) => (
            <div key={label} className="min-w-0">
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-signal"><Icon size={16} aria-hidden="true" /> {label}</p>
              <WorkflowSteps steps={laneSteps} />
            </div>
          ))}
        </div>
      ) : (
        <div className="p-3 sm:p-4"><WorkflowSteps steps={steps} /></div>
      )}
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
    <article id={id} className={`comic-card grid min-w-0 scroll-mt-2 gap-5 rounded-xl bg-panel p-4 transition-[border-color,box-shadow] sm:p-5 ${
      featured ? "featured-project border-line-feature md:col-span-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-7 lg:p-7" : "border-line md:row-span-4 md:grid-rows-subgrid"
    }`}>
      <div className="min-w-0">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="grid size-9 place-items-center rounded-lg border border-line-strong bg-tint text-signal">
            <Icon size={17} aria-hidden="true" />
          </span>
          <ProjectStatusBadge status={status} />
        </div>
        <h3 className={`font-display tracking-tight text-heading ${featured ? "text-3xl leading-tight sm:text-4xl" : "text-[1.75rem] leading-tight"}`}>{title}</h3>
        <p className="mt-2 text-base font-medium leading-6 text-detail-copy">{tagline}</p>
        <p className="mt-3 text-base leading-relaxed text-body-copy">{description}</p>
      </div>

      <ProjectWorkflow {...workflow} featured={featured} />

      <div className={`flex min-w-0 flex-col gap-4 ${featured ? "lg:col-start-1 lg:row-start-2" : "md:contents"}`}>
        <div>
          <ul aria-label="Technology stack" className="flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <li key={technology} className="rounded-md border border-line-strong bg-layer px-2.5 py-1 font-mono text-xs leading-5 text-detail-copy">
                {technology}
              </li>
            ))}
          </ul>

          {plannedTechnologies && (
            <p className="mt-3 text-sm leading-6 text-body-copy"><strong>Planned integrations:</strong> {plannedTechnologies}</p>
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
    <footer className="flex shrink-0 flex-wrap gap-2 border-t border-line bg-layer px-4 py-3 sm:px-8">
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
    status === "live" ? "bg-subtle-copy" : "bg-action-fill";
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
          className="flex max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl flex-col comic-panel overflow-hidden bg-layer sm:max-h-[calc(100dvh-3rem)] sm:rounded-3xl"
        >
          <header className="flex shrink-0 items-center justify-between gap-3 border-b border-line px-4 py-2 sm:px-8">
            <div className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${statusDot}`} aria-hidden="true" />
              <span className="text-sm font-medium text-body-copy">{statusLabel}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="flex size-11 items-center justify-center rounded-lg border border-line text-body-copy transition-colors hover:bg-hover-surface hover:text-heading"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          <div
            role="region"
            aria-label="Project details"
            tabIndex={0}
            className="min-h-0 overflow-y-auto overscroll-contain px-4 pt-5 pb-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-signal sm:px-8 sm:pt-6"
          >
            <h2
              id="project-modal-title"
              className="font-display text-3xl font-normal tracking-[-0.04em] text-heading sm:text-4xl"
            >
              {title}
            </h2>

            <p className="mt-2 text-base text-detail-copy">{subtitle}</p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-body-copy">{description}</p>

            {children}

            <figure className="mt-6">
              <figcaption className="mb-2 text-xs font-medium text-subtle-copy">Illustrative interface preview</figcaption>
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
      {...queueLessProject}
      onClose={onClose}
      subtitle={queueLessProject.tagline}
      preview={QueueLessPreview}
    >
      <section className="mt-6 rounded-xl border-2 border-line-strong bg-well p-4" aria-labelledby="queueless-engineering-heading">
        <h3 id="queueless-engineering-heading" className="text-base font-semibold text-heading">How queue position stays current</h3>
        <p className="mt-2 text-sm leading-6 text-body-copy">
          The React screen refreshes token status through the REST API every 10 seconds while the customer is waiting or being served. On each request, the backend counts earlier tokens that are still active and multiplies that count by the service&apos;s average duration to estimate the wait. When an earlier token is completed, the next refresh reflects the updated count and estimate.
        </p>
      </section>

      <div className="mt-8">
        <p className="text-xs uppercase tracking-[0.18em] text-body-copy">What it does</p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <FeatureItem
            icon={Users}
            title="Customer workflows"
            description="Discover services, join queues remotely, and track live position."
          />
          <FeatureItem
            icon={MapPin}
            title="Location discovery"
            description="Use location-based discovery, search, and filters to find relevant providers."
          />
          <FeatureItem
            icon={Clock3}
            title="Wait-time estimates"
            description="See how many people are ahead and expected wait time."
          />
          <FeatureItem
            icon={BriefcaseBusiness}
            title="Business tools"
            description="Create queues, manage services and tokens, track customers, and review queue history."
          />
        </div>
      </div>

      <div className="mt-8">
        <p className="text-xs uppercase tracking-[0.18em] text-body-copy">Technology</p>

        <div className="flex flex-wrap gap-2">
          {queueLessProject.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-line px-3 py-1.5 text-sm text-subtle-copy"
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
      {...applyFlowProject}
      onClose={onClose}
      subtitle={applyFlowProject.tagline}
      preview={ApplyFlowPreview}
    >
      <div className="mt-8">
        <p className="text-xs uppercase tracking-[0.18em] text-body-copy">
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
            description="Compare candidate skills with job requirements and show gaps."
          />
          <FeatureItem
            icon={BarChart3}
            title="Compatibility scoring"
            description="Prioritize opportunities based on technology fit."
          />
          <FeatureItem
            icon={GitBranch}
            title="Opportunity organization"
            description="Keep job opportunities and their application status in one place."
          />
        </div>
      </div>

      <div className="mt-8">
        <p className="text-xs uppercase tracking-[0.18em] text-body-copy">
          Technology
        </p>

        <div className="flex flex-wrap gap-2">
          {applyFlowProject.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-line px-3 py-1.5 text-sm text-subtle-copy"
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
        <p className="text-xs uppercase tracking-[0.18em] text-body-copy">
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
        <p className="text-xs uppercase tracking-[0.18em] text-body-copy">
          Technology
        </p>

        <div className="flex flex-wrap gap-2">
          {["React", "JavaScript", "Node.js", "MySQL"].map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-line px-3 py-1.5 text-sm text-subtle-copy"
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
    <div className="rounded-xl border border-line bg-hover-surface p-4">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-signal/20 bg-signal/5">
        <Icon size={15} className="text-signal" />
      </div>

      <h4 className="mt-4 text-sm font-medium text-heading">{title}</h4>

      <p className="mt-1 text-sm leading-6 text-body-copy">{description}</p>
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
        className="relative border-y border-line bg-section px-5 py-9 sm:px-8 lg:py-13"
      >
        <div className="mx-auto max-w-6xl">
          <span id="work-showcase" aria-hidden="true" className="block" />
          <div className="mb-5 flex min-w-0 items-center justify-between gap-3">
            <h2 id="projects-heading" className="comic-heading font-display text-4xl font-semibold tracking-[-0.045em] text-heading sm:text-5xl">
              Projects
            </h2>
            <img
              src="/project-stickers.webp"
              alt=""
              width="384"
              height="256"
              loading="lazy"
              decoding="async"
              className="project-stickers h-auto w-24 shrink-0 sm:w-32"
            />
          </div>
          <div className="grid gap-5 md:grid-cols-2">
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
              {...queueLessProject}
              id="project-queueless"
              icon={Clock3}
              featured
              workflow={{
                title: "Two sides of the queue",
                lanes: [
                  {
                    label: "Customer",
                    icon: Users,
                    steps: [
                      { label: "Search and filter nearby services" },
                      { label: "Join remotely and get a token" },
                      { label: "Track live position and estimated wait" },
                    ],
                  },
                  {
                    label: "Business",
                    icon: BriefcaseBusiness,
                    steps: [
                      { label: "Create queues and manage services" },
                      { label: "Track customers and manage tokens" },
                      { label: "Review queue history" },
                    ],
                  },
                ],
              }}
              onViewProject={() => setShowQueueLess(true)}
            />

            <ProjectCard
              {...applyFlowProject}
              icon={BriefcaseBusiness}
              workflow={{
                title: "Application workflow · In development",
                steps: [
                  { label: "Organize job opportunities" },
                  { label: "Track application progress" },
                  { label: "Score skill compatibility and identify gaps" },
                ],
              }}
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

          <div className="flex flex-wrap items-center justify-between gap-4 py-5 text-sm text-subtle-copy">
            <span>Want to see how this portfolio is put together?</span>
            <a href="https://github.com/premithach/updated_portfolio" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 font-medium text-detail-copy hover:text-signal">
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
          <p className="mt-6 text-sm font-semibold text-heading">Development and validation status</p>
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
