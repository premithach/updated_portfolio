import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Check,
  FileDown,
  Gauge,
  MessageSquareCheck,
  Target,
  Users,
} from "lucide-react";

const productAreas = [
  {
    icon: Target,
    title: "Goals",
    description:
      "Worked on goal creation and validation workflows, including AI-assisted experiences and automatic goal status updates.",
  },
  {
    icon: Users,
    title: "Surveys",
    description:
      "Built survey workflows from eNPS creation and launch through results exploration, comparisons, visualizations, and survey overview improvements.",
  },
  {
    icon: MessageSquareCheck,
    title: "Reviews",
    description:
      "Worked on review workflows including acknowledgement flows and additional product features that improve the review experience.",
  },
  {
    icon: FileDown,
    title: "Business Review",
    description:
      "Implemented frontend experiences for business review workflows, including PDF download functionality.",
  },
];

const engineeringHighlights = [
  {
    icon: Gauge,
    title: "Frontend performance",
    description:
      "Improved loading and responsiveness across data-heavy Goals and Surveys pages through frontend performance optimizations.",
  },
  {
    icon: BrainCircuit,
    title: "AI-assisted workflows",
    description:
      "Worked on AI-powered product experiences including goal creation and validation workflows.",
  },
  {
    icon: Check,
    title: "End-to-end delivery",
    description:
      "Owned frontend work from understanding requirements and designing UI flows through API integration, testing, and delivery.",
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="section-fade relative overflow-hidden bg-[#08090A] px-5 py-16 sm:px-8 lg:py-20"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-[-250px] top-1/3 h-[500px] w-[500px] rounded-full bg-[#8B5CF6]/5 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 max-w-2xl"
        >
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#8B5CF6]">
            EXPERIENCE
          </p>

          <h2 className="text-4xl font-semibold tracking-[-0.04em] text-[#F5F5F5] sm:text-5xl">
            Building products at scale.
          </h2>

          <p className="mt-4 text-base leading-7 text-[#92979D]">
            Frontend engineering experience across enterprise SaaS workflows,
            with a focus on product quality, performance, and scalable UI
            architecture.
          </p>
        </motion.div>

        {/* Main Experience Card */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-3xl border border-[#24272A] bg-[#0D0F11]"
        >
          <div className="p-6 sm:p-8 lg:p-12">
            {/* Company Header */}
            <div className="flex flex-col gap-6 border-b border-[#24272A] pb-8 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8B5CF6]/20 bg-[#8B5CF6]/10 text-sm font-bold text-[#A78BFA]">
                    P
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      Peoplebox.ai
                    </h3>

                    <p className="mt-1 text-xs text-[#6B7178]">
                      Enterprise SaaS
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
                    Associate Software Engineer
                  </p>

                  <p className="mt-2 text-sm text-[#777D84]">
                    Previously Software Engineering Intern
                  </p>
                </div>
              </div>

              <div className="sm:text-right">
                <p className="text-sm font-medium text-[#F5F5F5]">
                  Jan 2025 — Present
                </p>

                <div className="mt-2 flex flex-wrap gap-2 sm:justify-end">
                  <span className="rounded-full border border-[#24272A] bg-white/[0.02] px-3 py-1 text-[10px] text-[#777D84]">
                    Intern · Jan 2025 — Jun 2025
                  </span>

                  <span className="rounded-full border border-[#8B5CF6]/20 bg-[#8B5CF6]/5 px-3 py-1 text-[10px] text-[#A78BFA]">
                    Associate · Jul 2025 — Present
                  </span>
                </div>
              </div>
            </div>

            {/* Product Areas */}
            <div className="border-b border-[#24272A] py-8">
              <p className="mb-5 text-xs uppercase tracking-[0.18em] text-[#555B61]">
                Product areas
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                {productAreas.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.45,
                        delay: index * 0.06,
                      }}
                      className="group rounded-2xl border border-[#24272A] bg-white/[0.015] p-5 transition-all duration-300 hover:border-[#8B5CF6]/25 hover:bg-[#8B5CF6]/[0.025]"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#8B5CF6]/20 bg-[#8B5CF6]/5">
                          <Icon size={17} className="text-[#A78BFA]" />
                        </div>

                        <ArrowUpRight
                          size={15}
                          className="text-[#3F4246] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A78BFA]"
                        />
                      </div>

                      <h4 className="mt-5 text-sm font-medium text-white">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-xs leading-5 text-[#6B7178] transition-colors duration-300 group-hover:text-[#777D84]">
                        {item.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Engineering Highlights */}
            <div className="py-8">
              <div className="mb-5 flex items-end justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#555B61]">
                    Engineering focus
                  </p>

                  <p className="mt-2 text-sm text-[#777D84]">
                    How I approach frontend work in production.
                  </p>
                </div>
              </div>

              <div className="grid gap-px overflow-hidden rounded-2xl border border-[#24272A] bg-[#24272A] md:grid-cols-3">
                {engineeringHighlights.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.08,
                      }}
                      className="group bg-[#0D0F11] p-6 transition-colors duration-300 hover:bg-[#111315]"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#8B5CF6]/20 bg-[#8B5CF6]/5">
                        <Icon size={17} className="text-[#A78BFA]" />
                      </div>

                      <h4 className="mt-5 text-sm font-medium text-white">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-xs leading-6 text-[#6B7178] transition-colors duration-300 group-hover:text-[#777D84]">
                        {item.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Survey Detail */}
            <div className="border-t border-[#24272A] pt-8">
              <div className="rounded-2xl border border-[#8B5CF6]/15 bg-[#8B5CF6]/[0.025] p-6 sm:p-7">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#A78BFA]">
                      Survey work
                    </p>

                    <h4 className="mt-2 text-xl font-semibold text-white">
                      eNPS from creation to insights
                    </h4>

                    <p className="mt-3 max-w-3xl text-sm leading-6 text-[#777D84]">
                      Worked across the eNPS workflow from survey creation and
                      launch through results exploration. Built experiences for
                      viewing results through different comparisons, including
                      departments and managers across multiple attributes, along
                      with charts and other result visualizations.
                    </p>
                  </div>

                  <div className="shrink-0 rounded-xl border border-[#24272A] bg-[#0D0F11] px-4 py-3">
                    <p className="text-[10px] uppercase tracking-[0.15em] text-[#555B61]">
                      Focus
                    </p>

                    <p className="mt-1 text-xs font-medium text-[#C5C8CC]">
                      Product experience
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Detail */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#24272A] bg-white/[0.015] p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-[#555B61]">
                  Surveys
                </p>

                <h4 className="mt-3 text-base font-medium text-white">
                  Faster survey overview
                </h4>

                <p className="mt-2 text-sm leading-6 text-[#6B7178]">
                  Worked on improving the loading experience of the Surveys
                  overview page and making data-heavy workflows more responsive.
                </p>
              </div>

              <div className="rounded-2xl border border-[#24272A] bg-white/[0.015] p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-[#555B61]">
                  Goals
                </p>

                <h4 className="mt-3 text-base font-medium text-white">
                  Faster Goals experience
                </h4>

                <p className="mt-2 text-sm leading-6 text-[#6B7178]">
                  Worked on improving Goals page loading and responsiveness
                  while building goal creation, validation, and automatic status
                  update workflows.
                </p>
              </div>
            </div>

            {/* Delivery */}
            <div className="mt-8 flex flex-col gap-4 border-t border-[#24272A] pt-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-2xl text-sm leading-6 text-[#6B7178]">
                Worked closely with Product, Design, and Backend teams to turn
                requirements into responsive, production-ready frontend
                experiences.
              </p>

              <a
                href="#contact"
                className="group flex shrink-0 items-center gap-2 text-sm font-medium text-[#A78BFA] transition-colors hover:text-white"
              >
                Let&apos;s connect
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}

export default Experience;
