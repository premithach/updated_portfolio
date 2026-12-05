import { useRef, useState } from "react";
import { useModalA11y } from "../../hooks/useModalA11y";
import { motion, AnimatePresence } from "framer-motion";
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
  "flex h-[21rem] w-full flex-col overflow-hidden rounded-2xl border border-[#ded9ce] bg-[#ebe6dc] shadow-2xl sm:h-[23rem]";

function ProjectBrowserFrame({ siteUrl, children }) {
  return (
    <div className={previewFrameClass}>
      <div className="flex shrink-0 items-center justify-between border-b border-[#ded9ce] px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#d2cabe]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#d2cabe]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#d2cabe]" />
        </div>
        <div className="hidden max-w-[min(100%,16rem)] truncate rounded-md border border-[#ded9ce] bg-[#ebe6dc] px-6 py-1 text-[10px] text-[#8a867b] sm:block">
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
          <div className="text-sm font-bold text-[#292923]">
            Queue<span className="text-[#b66043]">Less</span>
          </div>
          <div className="hidden items-center gap-4 text-[10px] text-[#79766d] sm:flex">
            <span>Discover</span>
            <span>My Queues</span>
            <span>History</span>
          </div>
          <div className="h-7 w-7 rounded-full bg-[#b66043]/20" />
        </div>

        <div className="mb-3">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#b66043]">
            Find services nearby
          </p>
          <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[#292923] sm:text-xl">
            Skip the wait. Join the queue remotely.
          </h3>
        </div>

        <div className="mb-3 flex items-center gap-2 rounded-xl border border-[#ded9ce] bg-[#ebe6dc] px-3 py-2.5">
          <Search size={14} className="text-[#79766d]" />
          <span className="text-xs text-[#8a867b]">
            Search hospitals, salons, restaurants...
          </span>
        </div>

        <div className="mb-3 flex items-center gap-2 text-[10px] text-[#79766d]">
          <MapPin size={12} className="text-[#b66043]" />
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
    <div className="rounded-xl border border-[#ded9ce] bg-[#ebe6dc] p-4 transition-colors duration-300 hover:border-[#b66043]/30">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h4 className="text-xs font-medium text-[#292923]">{title}</h4>
          <p className="mt-1 text-[10px] text-[#79766d]">{category}</p>
        </div>
        <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-[9px] text-emerald-700">
          Open
        </span>
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-[10px] text-[#77746c]">
          <Users size={11} />
          {people}
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-[#77746c]">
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
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#b66043]">
              Dashboard
            </p>

            <h3 className="mt-1.5 text-lg font-semibold text-[#292923] sm:text-xl">
              Job applications
            </h3>
          </div>

          <div className="rounded-lg border border-[#b66043]/20 bg-[#b66043]/10 px-2.5 py-1.5 text-[9px] text-[#a6533a]">
            12 active
          </div>
        </div>

        <div className="mb-3 grid grid-cols-3 gap-2">
          <MiniStat label="Applied" value="24" />
          <MiniStat label="Interviews" value="6" />
          <MiniStat label="Offers" value="2" />
        </div>

        <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-[#ded9ce] bg-[#e9e5dc] p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[10px] text-[#77746c]">
              Application pipeline
            </span>

            <BriefcaseBusiness size={13} className="text-[#b66043]" />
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
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#b66043]">
              Your kitchen
            </p>
            <h3 className="mt-1.5 text-lg font-semibold text-[#292923] sm:text-xl">
              At a glance
            </h3>
          </div>
          <span className="rounded-full border border-[#ded9ce] bg-[#f7f5ef] px-3 py-1 text-[10px] text-[#69675f]">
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
                className="flex items-center gap-3 rounded-xl border border-[#ded9ce] bg-[#f7f5ef] px-3 py-3"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e9e5dc] text-[#a6533a]">
                  <Icon size={16} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-[#292923]">{item.name}</p>
                  <p className="mt-0.5 text-[10px] text-[#8a867b]">{item.detail}</p>
                </div>
                <span
                  className={`text-[9px] ${item.urgent ? "text-[#a6533a]" : "text-[#69675f]"}`}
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
    <div className="rounded-xl border border-[#ded9ce] bg-[#ebe6dc] p-3">
      <p className="text-lg font-semibold text-[#292923]">{value}</p>

      <p className="mt-1 text-[9px] text-[#8a867b]">{label}</p>
    </div>
  );
}

function PipelineRow({ company, companyName, stage }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-white/5 bg-[#e9e5dc] px-3 py-2.5">
      <div>
        <p className="text-[10px] font-medium text-[#292923]">{company}</p>

        <p className="mt-0.5 text-[9px] text-[#8a867b]">{companyName}</p>
      </div>

      <span className="rounded-full bg-[#b66043]/10 px-2 py-1 text-[8px] text-[#a6533a]">
        {stage}
      </span>
    </div>
  );
}

const projectPrimaryAction =
  "group/link flex items-center gap-2 rounded-full bg-[#b66043] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#984c34]";
const projectSecondaryAction =
  "flex items-center gap-2 rounded-xl border border-[#ded9ce] px-4 py-2.5 text-xs font-semibold text-[#292923] transition-colors hover:border-[#b66043]/30 hover:bg-[#b66043]/5";

function ProjectStatusBadge({ status }) {
  if (status === "live") {
    return (
      <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-medium text-emerald-800">
        Live
      </span>
    );
  }

  return (
    <span className="rounded-full bg-[#b66043]/10 px-2.5 py-1 text-[10px] font-medium text-[#a6533a]">
      In progress
    </span>
  );
}

const projectGridClass =
  "grid h-full grid-rows-[1fr_auto] gap-8 p-6 sm:p-8";

const testAutomationProject = {
  title: "AI-Powered Test Automation Platform",
  status: "in-progress",
  tagline: "From software requirements to Playwright tests.",
  description:
    "Uses the OpenAI API to turn software requirements into structured test cases covering positive, negative, boundary, and edge scenarios.",
  technologies: [
    "React", "JavaScript", "Python", "FastAPI", "OpenAI API",
    "PostgreSQL", "Playwright", "TanStack AI", "AG-UI",
  ],
  githubUrl: "https://github.com/premithach/ai-powered-test-automation-platform",
};

const testAutomationFeatures = [
  {
    icon: Sparkles,
    title: "Test case generation",
    description: "Generate structured test cases from software requirements for review and approval.",
  },
  {
    icon: GitBranch,
    title: "Playwright script generation",
    description: "Use approved cases and context from GitHub repositories to generate Playwright scripts.",
  },
  {
    icon: Search,
    title: "AI-assisted failure analysis",
    description: "Analyze execution logs, screenshots, and error traces to suggest likely causes and debugging steps.",
  },
];

function TestAutomationPreview() {
  return (
    <ProjectBrowserFrame siteUrl="Test automation workflow">
      <div className="grid gap-2">
        {testAutomationFeatures.map(({ icon: Icon, title }) => (
          <div key={title} className="flex items-center gap-3 rounded-xl border border-[#ded9ce] bg-[#f7f5ef] px-4 py-4">
            <Icon size={18} aria-hidden="true" className="shrink-0 text-[#a6533a]" />
            <span className="text-sm font-medium text-[#292923]">{title}</span>
          </div>
        ))}
      </div>
    </ProjectBrowserFrame>
  );
}

function ProjectCard({
  eyebrow,
  title,
  status,
  tagline,
  description,
  features,
  technologies,
  liveDemoUrl,
  githubUrl,
  onViewProject,
  preview: Preview,
  delay = 0,
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay }}
      className="overflow-hidden rounded-3xl bg-[#f1eee6]"
    >
      <div className={projectGridClass}>
        <div className="flex flex-col justify-between gap-10">
          <div>
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="font-serif text-lg italic text-[#b66043]">{eyebrow}</span>
              <ProjectStatusBadge status={status} />
            </div>

            <h3 className="font-serif text-3xl font-normal tracking-[-0.04em] text-[#292923] sm:text-4xl">
              {title}
            </h3>

            <p className="mt-3 text-lg text-[#4c4a43]">{tagline}</p>

            <p className="mt-5 min-h-[4.5rem] text-sm leading-6 text-[#77746c]">{description}</p>

            <div className="mt-7 space-y-3">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3 text-xs text-[#69675f]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#b66043]" />
                  {feature}
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="min-h-[2.75rem]">
              <div className="flex flex-wrap gap-2">
                {technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-[#ded9ce] px-3 py-1.5 text-[11px] text-[#69675f]"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            <ProjectActionButtons
              liveDemoUrl={liveDemoUrl}
              onViewProject={onViewProject}
              githubUrl={githubUrl}
            />
          </div>
        </div>

        <motion.div
          whileHover={{ y: -6 }}
          transition={{ duration: 0.3 }}
          className="flex w-full items-center"
        >
          <Preview />
        </motion.div>
      </div>
    </motion.article>
  );
}

function ProjectActionButtons({ liveDemoUrl, onViewProject, githubUrl }) {
  return (
    <div className="mt-7 flex flex-wrap gap-3">
      {liveDemoUrl ? (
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
      ) : (
        <span
          className="flex cursor-not-allowed items-center gap-2 rounded-full bg-[#b66043]/35 px-4 py-2.5 text-xs font-semibold text-white/90"
          title="Live demo coming soon"
        >
          Live demo
        </span>
      )}

      <button type="button" onClick={onViewProject} className={projectSecondaryAction}>
        View project
      </button>

      <a
        href={githubUrl}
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
    <div className="mt-8 flex flex-wrap gap-3 pt-2">
      {liveDemoUrl ? (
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
      ) : (
        <span
          className="flex cursor-not-allowed items-center gap-2 rounded-full bg-[#b66043]/35 px-4 py-2.5 text-xs font-semibold text-white/90"
          title="Live demo coming soon"
        >
          Live demo
        </span>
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
    </div>
  );
}

function ProjectModalShell({ onClose, status, title, subtitle, description, children, liveDemoUrl, githubUrl }) {
  const panelRef = useRef(null);
  useModalA11y({ isOpen: true, onClose, panelRef });

  const statusDot =
    status === "live" ? "bg-emerald-500" : "bg-[#b66043]";
  const statusLabel = status === "live" ? "Live" : "In progress";

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-5 py-8 backdrop-blur-sm"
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
          transition={{ duration: 0.25 }}
          onClick={(event) => event.stopPropagation()}
          className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-[#f1eee6] p-6 shadow-2xl sm:p-8"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg border border-[#ded9ce] text-[#77746c] transition-colors hover:border-[#b66043]/30 hover:text-[#292923]"
          >
            <X size={17} />
          </button>

          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${statusDot}`} />
            <span
              className={`text-xs font-medium uppercase tracking-[0.15em] ${
                status === "live" ? "text-emerald-700" : "text-[#a6533a]"
              }`}
            >
              {statusLabel}
            </span>
          </div>

          <h2
            id="project-modal-title"
            className="mt-4 pr-10 font-serif text-3xl font-normal tracking-[-0.04em] text-[#292923] sm:text-4xl"
          >
            {title}
          </h2>

          <p className="mt-2 text-base text-[#4c4a43]">{subtitle}</p>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#77746c]">{description}</p>

          {children}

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
    >
      <div className="mt-8">
        <p className="text-xs uppercase tracking-[0.18em] text-[#8a867b]">What it does</p>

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
        <p className="text-xs uppercase tracking-[0.18em] text-[#8a867b]">Technology</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {["React", "TypeScript", "Node.js", "MySQL"].map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-[#ded9ce] px-3 py-1.5 text-[11px] text-[#69675f]"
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
    >
      <div className="mt-8">
        <p className="text-xs uppercase tracking-[0.18em] text-[#8a867b]">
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
        <p className="text-xs uppercase tracking-[0.18em] text-[#8a867b]">
          Technology
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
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
              className="rounded-full border border-[#ded9ce] px-3 py-1.5 text-[11px] text-[#69675f]"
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
    >
      <div className="mt-8">
        <p className="text-xs uppercase tracking-[0.18em] text-[#8a867b]">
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
        <p className="text-xs uppercase tracking-[0.18em] text-[#8a867b]">
          Technology
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {["React", "JavaScript", "Node.js", "MySQL"].map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-[#ded9ce] px-3 py-1.5 text-[11px] text-[#69675f]"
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
    <div className="rounded-xl border border-[#ded9ce] bg-[#ece8df] p-4">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#b66043]/20 bg-[#b66043]/5">
        <Icon size={15} className="text-[#a6533a]" />
      </div>

      <h4 className="mt-4 text-sm font-medium text-[#292923]">{title}</h4>

      <p className="mt-1 text-xs leading-5 text-[#79766d]">{description}</p>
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
        className="relative bg-[#f7f5ef] px-5 pt-14 pb-10 sm:px-8 lg:pt-16 lg:pb-12"
      >
        <div className="mx-auto max-w-6xl">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10 max-w-2xl"
          >
            <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#b66043]">
              A FEW THINGS I’VE MADE
            </p>

            <h2 className="font-serif text-4xl font-normal tracking-[-0.04em] text-[#292923] sm:text-5xl">
              Little ideas, made real.
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-[#69675f]">
              Side projects spanning test automation, kitchen inventory, queue management, and job search.
            </p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-2">
            <ProjectCard
              {...testAutomationProject}
              eyebrow="Developer tools"
              features={testAutomationFeatures.map(({ title }) => title)}
              onViewProject={() => setShowTestAutomation(true)}
              preview={TestAutomationPreview}
            />

            <ProjectCard
              delay={0}
              eyebrow="Pantry at Home"
              title="Pantry at Home"
              status="live"
              tagline="Home kitchen inventory & meal inspiration."
              description="A kitchen dashboard to track what you have, spot what to use soon, and get AI-powered meal ideas from the ingredients already on your shelves."
              features={[
                "Overview with pantry stats and use-soon alerts",
                "Inventory by category with use-by dates",
                "AI recipe suggestions built from what’s at home",
                "Shopping list and kitchen preferences",
              ]}
              technologies={["React", "JavaScript", "Node.js", "MySQL"]}
              liveDemoUrl="https://pantry-at-home.vercel.app/"
              githubUrl="https://github.com/premithach/pantry-at-home"
              onViewProject={() => setShowPantry(true)}
              preview={PantryPreview}
            />

            <ProjectCard
              delay={0.08}
              eyebrow="QueueLess"
              title="QueueLess"
              status="live"
              tagline="Real-time queue management platform."
              description="A full-stack platform for discovering nearby services, joining queues remotely, and tracking live position—with tools for businesses to manage tokens and flow."
              features={[
                "Customer & business workflows",
                "Location-based service discovery",
                "Live queue tracking & wait estimates",
                "Service and token management",
              ]}
              technologies={["React", "TypeScript", "Node.js", "MySQL"]}
              liveDemoUrl="https://queueless-seven-puce.vercel.app/"
              githubUrl="https://github.com/premithach/queueless"
              onViewProject={() => setShowQueueLess(true)}
              preview={QueueLessPreview}
            />

            <ProjectCard
              delay={0.15}
              eyebrow="ApplyFlow"
              title="ApplyFlow"
              status="in-progress"
              tagline="Skill-based job application tracker."
              description="A job search workspace that centralizes applications, stages, interviews, follow-ups, and skill-based matching to help candidates stay organized."
              features={[
                "Application pipeline tracking",
                "Skill-based job discovery",
                "Compatibility scoring",
                "Advanced search & filtering",
              ]}
              technologies={[
                "React",
                "JavaScript",
                "Redux Toolkit",
                "Ruby on Rails",
                "MySQL",
              ]}
              githubUrl="https://github.com/premithach/applyflow"
              onViewProject={() => setShowApplyFlow(true)}
              preview={ApplyFlowPreview}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 py-5 text-sm text-[#69675f]">
            <span>Want to see how this portfolio is put together?</span>
            <a href="https://github.com/premithach/updated_portfolio" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 font-medium text-[#4c4a43] hover:text-[#b66043]">
              <SiGithub size={15} /> Portfolio source <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </section>

      {showTestAutomation && (
        <ProjectModalShell
          {...testAutomationProject}
          subtitle={testAutomationProject.tagline}
          onClose={() => setShowTestAutomation(false)}
        >
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {testAutomationFeatures.map((feature) => (
              <FeatureItem key={feature.title} {...feature} />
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
