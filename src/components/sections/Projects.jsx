import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Clock3,
  MapPin,
  Search,
  Users,
  X,
  GitBranch,
  Target,
  BarChart3,
  BriefcaseBusiness,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

/* ---------------------------------------------
   QueueLess Preview
--------------------------------------------- */

function QueueLessPreview() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0A0B0D] shadow-2xl">
      {/* Browser Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </div>

        <div className="hidden rounded-md border border-white/10 bg-white/[0.03] px-8 py-1 text-[10px] text-[#555B61] sm:block">
          queueless-seven-puce.vercel.app
        </div>

        <div className="w-10" />
      </div>

      {/* App Preview */}
      <div className="p-5 sm:p-8">
        {/* App Navbar */}
        <div className="mb-8 flex items-center justify-between">
          <div className="text-sm font-bold text-white">
            Queue<span className="text-[#8B5CF6]">Less</span>
          </div>

          <div className="hidden items-center gap-4 text-[10px] text-[#6B7178] sm:flex">
            <span>Discover</span>
            <span>My Queues</span>
            <span>History</span>
          </div>

          <div className="h-7 w-7 rounded-full bg-[#8B5CF6]/20" />
        </div>

        {/* Heading */}
        <div className="mb-5">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#8B5CF6]">
            Find services nearby
          </p>

          <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Skip the wait.
            <br />
            Join the queue remotely.
          </h3>
        </div>

        {/* Search */}
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
          <Search size={14} className="text-[#6B7178]" />

          <span className="text-xs text-[#555B61]">
            Search hospitals, salons, restaurants...
          </span>
        </div>

        {/* Location */}
        <div className="mb-4 flex items-center gap-2 text-[10px] text-[#6B7178]">
          <MapPin size={12} className="text-[#8B5CF6]" />
          Nearby services
        </div>

        {/* Service Cards */}
        <div className="grid gap-3 sm:grid-cols-2">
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
      </div>
    </div>
  );
}

function ServiceCard({ title, category, people, wait }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4 transition-colors duration-300 hover:border-[#8B5CF6]/30">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h4 className="text-xs font-medium text-white">{title}</h4>

          <p className="mt-1 text-[10px] text-[#6B7178]">{category}</p>
        </div>

        <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-[9px] text-emerald-400">
          Open
        </span>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-[10px] text-[#777D84]">
          <Users size={11} />
          {people}
        </div>

        <div className="flex items-center gap-1.5 text-[10px] text-[#777D84]">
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
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0A0B0D] shadow-2xl">
      {/* Browser Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </div>

        <div className="hidden rounded-md border border-white/10 bg-white/[0.03] px-8 py-1 text-[10px] text-[#555B61] sm:block">
          ApplyFlow
        </div>

        <div className="w-10" />
      </div>

      {/* Dashboard */}
      <div className="p-5 sm:p-8">
        <div className="mb-7 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#8B5CF6]">
              Dashboard
            </p>

            <h3 className="mt-2 text-xl font-semibold text-white">
              Job applications
            </h3>
          </div>

          <div className="rounded-lg border border-[#8B5CF6]/20 bg-[#8B5CF6]/10 px-2.5 py-1.5 text-[9px] text-[#A78BFA]">
            12 active
          </div>
        </div>

        {/* Stats */}
        <div className="mb-5 grid grid-cols-3 gap-2">
          <MiniStat label="Applied" value="24" />
          <MiniStat label="Interviews" value="6" />
          <MiniStat label="Offers" value="2" />
        </div>

        {/* Pipeline */}
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[10px] text-[#777D84]">
              Application pipeline
            </span>

            <BriefcaseBusiness size={13} className="text-[#8B5CF6]" />
          </div>

          <div className="space-y-2">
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
      </div>
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.025] p-3">
      <p className="text-lg font-semibold text-white">{value}</p>

      <p className="mt-1 text-[9px] text-[#555B61]">{label}</p>
    </div>
  );
}

function PipelineRow({ company, companyName, stage }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5">
      <div>
        <p className="text-[10px] font-medium text-white">{company}</p>

        <p className="mt-0.5 text-[9px] text-[#555B61]">{companyName}</p>
      </div>

      <span className="rounded-full bg-[#8B5CF6]/10 px-2 py-1 text-[8px] text-[#A78BFA]">
        {stage}
      </span>
    </div>
  );
}

/* ---------------------------------------------
   ApplyFlow Modal
--------------------------------------------- */

function ApplyFlowModal({ onClose }) {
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
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.25 }}
          onClick={(event) => event.stopPropagation()}
          className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#24272A] bg-[#0D0F11] p-6 shadow-2xl sm:p-8"
        >
          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg border border-[#24272A] text-[#777D84] transition-colors hover:border-[#8B5CF6]/30 hover:text-white"
          >
            <X size={17} />
          </button>

          {/* Status */}
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" />

            <span className="text-xs font-medium uppercase tracking-[0.15em] text-[#A78BFA]">
              In Progress
            </span>
          </div>

          {/* Title */}
          <h2 className="mt-4 pr-10 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
            ApplyFlow
          </h2>

          <p className="mt-2 text-base text-[#C5C8CC]">
            Skill-Based Job Application Tracker
          </p>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#777D84]">
            ApplyFlow is an end-to-end job search and application management
            platform designed to centralize job opportunities, application
            stages, interviews, follow-ups, and skill-based job matching in a
            single workspace.
          </p>

          {/* What it solves */}
          <div className="mt-8">
            <p className="text-xs uppercase tracking-[0.18em] text-[#555B61]">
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

          {/* Technology */}
          <div className="mt-8">
            <p className="text-xs uppercase tracking-[0.18em] text-[#555B61]">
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
                  className="rounded-full border border-[#24272A] px-3 py-1.5 text-[11px] text-[#92979D]"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

          {/* GitHub */}
          <div className="mt-8 border-t border-[#24272A] pt-7">
            <a
              href="https://github.com/premithach"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl border border-[#24272A] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:border-[#8B5CF6]/30 hover:bg-[#8B5CF6]/5"
            >
              <FaGithub size={15} />
              View GitHub
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function FeatureItem({ icon: Icon, title, description }) {
  return (
    <div className="rounded-xl border border-[#24272A] bg-white/[0.015] p-4">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#8B5CF6]/20 bg-[#8B5CF6]/5">
        <Icon size={15} className="text-[#A78BFA]" />
      </div>

      <h4 className="mt-4 text-sm font-medium text-white">{title}</h4>

      <p className="mt-1 text-xs leading-5 text-[#6B7178]">{description}</p>
    </div>
  );
}

/* ---------------------------------------------
   Projects
--------------------------------------------- */

function Projects() {
  const [showApplyFlow, setShowApplyFlow] = useState(false);

  return (
    <>
      <section
        id="work"
        className="section-fade relative bg-[#08090A] px-5 py-16 sm:px-8 lg:py-20"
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
            <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#8B5CF6]">
              SELECTED WORK
            </p>

            <h2 className="text-4xl font-semibold tracking-[-0.04em] text-[#F5F5F5] sm:text-5xl">
              Products I&apos;ve built.
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-[#92979D]">
              A selection of projects where I focused on product thinking,
              frontend architecture, performance, and user experience.
            </p>
          </motion.div>

          {/* QueueLess */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group overflow-hidden rounded-3xl border border-[#24272A] bg-[#0D0F11]"
          >
            <div className="grid gap-10 p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:p-12">
              <div className="flex flex-col justify-between">
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-sm text-[#555B61]">01</span>

                    <span className="rounded-full border border-[#8B5CF6]/20 bg-[#8B5CF6]/5 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-[#A78BFA]">
                      Featured Project
                    </span>
                  </div>

                  <h3 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                    QueueLess
                  </h3>

                  <p className="mt-3 text-lg text-[#C5C8CC]">
                    Real-time queue management platform.
                  </p>

                  <p className="mt-5 text-sm leading-6 text-[#777D84]">
                    A full-stack platform that helps customers discover nearby
                    services, join queues remotely, and track their live queue
                    position while giving businesses tools to manage services,
                    customers, and token flow.
                  </p>

                  <div className="mt-7 space-y-3">
                    {[
                      "Customer & business workflows",
                      "Location-based service discovery",
                      "Live queue tracking & waiting-time estimation",
                      "Service and token management",
                    ].map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 text-xs text-[#92979D]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-10">
                  <div className="flex flex-wrap gap-2">
                    {["React", "TypeScript", "Node.js", "MySQL"].map(
                      (technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-[#24272A] px-3 py-1.5 text-[11px] text-[#92979D]"
                        >
                          {technology}
                        </span>
                      ),
                    )}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href="https://queueless-seven-puce.vercel.app/"
                      target="_blank"
                      rel="noreferrer"
                      className="group/link flex items-center gap-2 rounded-xl bg-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#7C3AED]"
                    >
                      Live Demo
                      <ArrowUpRight
                        size={14}
                        className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                      />
                    </a>

                    <a
                      href="https://github.com/premithach/queueless"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-xl border border-[#24272A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#8B5CF6]/30 hover:bg-[#8B5CF6]/5"
                    >
                      <FaGithub size={14} />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>

              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="flex items-center"
              >
                <QueueLessPreview />
              </motion.div>
            </div>
          </motion.article>

          {/* ApplyFlow */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="group mt-6 overflow-hidden rounded-3xl border border-[#24272A] bg-[#0D0F11]"
          >
            <div className="grid gap-10 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-12">
              {/* Preview */}
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="order-2 flex items-center lg:order-1"
              >
                <ApplyFlowPreview />
              </motion.div>

              {/* Information */}
              <div className="order-1 flex flex-col justify-between lg:order-2">
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-sm text-[#555B61]">02</span>

                    <span className="rounded-full border border-[#8B5CF6]/20 bg-[#8B5CF6]/5 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-[#A78BFA]">
                      In Progress
                    </span>
                  </div>

                  <h3 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                    ApplyFlow
                  </h3>

                  <p className="mt-3 text-lg text-[#C5C8CC]">
                    Skill-based job application tracker.
                  </p>

                  <p className="mt-5 text-sm leading-6 text-[#777D84]">
                    A job search workspace that centralizes applications,
                    stages, interviews, follow-ups, and skill-based job matching
                    to help candidates organize their search.
                  </p>

                  <div className="mt-7 space-y-3">
                    {[
                      "Application pipeline tracking",
                      "Skill-based job discovery",
                      "Compatibility scoring",
                      "Advanced search & filtering",
                    ].map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 text-xs text-[#92979D]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-10">
                  <div className="flex flex-wrap gap-2">
                    {[
                      "React",
                      "JavaScript",
                      "Redux Toolkit",
                      "Ruby on Rails",
                      "MySQL",
                    ].map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-[#24272A] px-3 py-1.5 text-[11px] text-[#92979D]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setShowApplyFlow(true)}
                      className="group/link flex items-center gap-2 rounded-xl bg-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#7C3AED]"
                    >
                      View Project
                      <ArrowUpRight
                        size={14}
                        className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                      />
                    </button>

                    <a
                      href="https://github.com/premithach"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-xl border border-[#24272A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#8B5CF6]/30 hover:bg-[#8B5CF6]/5"
                    >
                      <FaGithub size={14} />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* ApplyFlow Modal */}
      {showApplyFlow && (
        <ApplyFlowModal onClose={() => setShowApplyFlow(false)} />
      )}
    </>
  );
}

export default Projects;
