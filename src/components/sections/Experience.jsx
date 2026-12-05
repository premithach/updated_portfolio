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
      "Built NOVA AI workflows for goal creation and validation, with review and approval, editing, and direct creation of approved goals in the dashboard.",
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
      "Integrated the AG-UI protocol for streamed NOVA AI responses and live updates as agents work through goal creation and validation.",
  },
  {
    icon: Check,
    title: "End-to-end delivery",
    description:
      "Owned frontend work from understanding requirements and designing UI flows through API integration, testing, and delivery.",
  },
  {
    icon: Check,
    title: "Test automation",
    description:
      "Built Playwright end-to-end flows for eNPS surveys and automated compensation-cycle data setup through Appsmith.",
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#f7f5ef] px-5 py-8 sm:px-8 lg:py-10"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-[-250px] top-1/3 h-[500px] w-[500px] rounded-full bg-[#b66043]/[0.025] blur-[140px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 max-w-2xl"
        >
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#b66043]">
            EXPERIENCE
          </p>

          <h1 className="font-serif text-4xl font-normal tracking-[-0.04em] text-[#292923] sm:text-5xl">
            What I’ve been working on.
          </h1>

          <p className="mt-4 text-base leading-7 text-[#69675f]">
            I’ve grown from intern to Software Engineer at Peoplebox, working on product experiences, AI-assisted goal workflows, and automated testing.
          </p>
        </motion.div>

        {/* Main Experience Card */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-3xl bg-[#f1eee6]"
        >
          <div className="p-6 pb-8 sm:p-8 sm:pb-8 lg:p-12 lg:pb-8">
            {/* Company Header */}
            <div className="flex flex-col gap-6 pb-8 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#b66043]/20 bg-[#b66043]/10 text-sm font-bold text-[#a6533a]">
                    P
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-[#292923]">
                      Peoplebox.ai
                    </h3>

                    <p className="mt-1 text-xs text-[#79766d]">
                      Enterprise SaaS
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-2xl font-semibold tracking-tight text-[#292923]">
                    Software Engineer
                  </p>

                  <p className="mt-2 text-sm text-[#77746c]">
                    Peoplebox.ai · Bengaluru, India
                  </p>
                </div>
              </div>

              <div className="sm:text-right">
                <p className="text-sm font-medium text-[#292923]">
                  Jul 2025 — Present
                </p>

                <div className="mt-2 flex flex-wrap gap-2 sm:justify-end">
                  <span className="rounded-full border border-[#ded9ce] bg-[#e9e5dc] px-3 py-1 text-[10px] text-[#77746c]">
                    Intern · Jan 2025 — Jun 2025
                  </span>
                </div>
              </div>
            </div>

            <details className="group/details rounded-xl border border-[#ded9ce] px-4 sm:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 text-sm font-medium text-[#292923] [&::-webkit-details-marker]:hidden">
                Product areas and engineering focus
                <span aria-hidden="true" className="text-lg leading-none text-[#a6533a] group-open/details:hidden">+</span>
                <span aria-hidden="true" className="hidden text-lg leading-none text-[#a6533a] group-open/details:inline">−</span>
              </summary>

              {/* Product Areas */}
              <div className="py-8">
                <p className="mb-5 text-xs uppercase tracking-[0.18em] text-[#8a867b]">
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
                        className="group rounded-xl bg-[#f7f5ef] p-5 transition-colors duration-300 hover:bg-[#ebe6dc]"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#b66043]/20 bg-[#b66043]/5">
                            <Icon size={17} className="text-[#a6533a]" />
                          </div>

                          <ArrowUpRight
                            size={15}
                            className="text-[#aaa497] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#a6533a]"
                          />
                        </div>

                        <h4 className="mt-5 text-sm font-medium text-[#292923]">
                          {item.title}
                        </h4>

                        <p className="mt-2 text-xs leading-5 text-[#79766d] transition-colors duration-300 group-hover:text-[#77746c]">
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
                    <p className="text-xs uppercase tracking-[0.18em] text-[#8a867b]">
                      Engineering focus
                    </p>

                    <p className="mt-2 text-sm text-[#77746c]">
                      How I approach frontend work in production.
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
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
                        className="group bg-[#f1eee6] p-6 transition-colors duration-300 hover:bg-[#ebe6dc]"
                      >
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#b66043]/20 bg-[#b66043]/5">
                          <Icon size={17} className="text-[#a6533a]" />
                        </div>

                        <h4 className="mt-5 text-sm font-medium text-[#292923]">
                          {item.title}
                        </h4>

                        <p className="mt-2 text-xs leading-6 text-[#79766d] transition-colors duration-300 group-hover:text-[#77746c]">
                          {item.description}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </details>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "AG-UI streaming for live NOVA AI goal flows",
                "Playwright automation for eNPS survey journeys",
                "Faster load on data-heavy Goals & Surveys pages",
              ].map((outcome) => (
                <span
                  key={outcome}
                  className="rounded-full border border-[#ded9ce] bg-[#f7f5ef] px-3 py-1.5 text-[10px] leading-snug text-[#69675f] sm:text-[11px]"
                >
                  {outcome}
                </span>
              ))}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <article className="rounded-2xl bg-[#f7f5ef] p-5 sm:p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-[#a6533a]">Goals · NOVA AI + AG-UI</p>
                <h4 className="mt-2 text-base font-medium text-[#292923]">AI-assisted goal creation and validation</h4>
                <p className="mt-2 text-sm leading-6 text-[#79766d]">
                  Built flows for AI-assisted planning, goal review and editing, and creating approved goals in the dashboard. AG-UI streams agent responses and progress updates live.
                </p>
              </article>
              <article className="rounded-2xl bg-[#f7f5ef] p-5 sm:p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-[#a6533a]">Surveys · eNPS</p>
                <h4 className="mt-2 text-base font-medium text-[#292923]">From survey setup to useful insights</h4>
                <p className="mt-2 text-sm leading-6 text-[#79766d]">
                  Worked across survey creation, benchmarking, responses, and analytics, including department and manager comparisons. Also improved loading on the data-heavy Surveys overview.
                </p>
              </article>
            </div>

            {/* Delivery */}
            <div className="mt-8 flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-2xl text-sm leading-6 text-[#79766d]">
                Worked closely with Product, Design, and Backend teams to turn
                requirements into responsive, production-ready frontend
                experiences.
              </p>

              <a
                href="/#contact"
                className="group flex shrink-0 items-center gap-2 text-sm font-medium text-[#a6533a] transition-colors hover:text-[#292923]"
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
