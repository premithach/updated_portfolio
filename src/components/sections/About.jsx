import { motion } from "framer-motion";
import { Code2, Lightbulb, Layers3, ArrowUpRight } from "lucide-react";

const principles = [
  {
    icon: Code2,
    number: "01",
    title: "Build with intention",
    description:
      "I focus on reusable components, predictable state management, and frontend architecture that stays maintainable as products grow.",
  },
  {
    icon: Layers3,
    number: "02",
    title: "Think beyond the UI",
    description:
      "I enjoy understanding the product problem behind a feature and turning complex requirements into simple, intuitive experiences.",
  },
  {
    icon: Lightbulb,
    number: "03",
    title: "Keep improving",
    description:
      "I'm constantly exploring better frontend patterns, performance techniques, and ways to make interfaces faster and easier to use.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="section-fade relative overflow-hidden bg-[#08090A] px-5 py-16 sm:px-8 lg:py-20"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-[-250px] top-1/3 h-[450px] w-[450px] rounded-full bg-[#8B5CF6]/5 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid gap-8 lg:grid-cols-[0.65fr_1.35fr]"
        >
          {/* Label */}
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-[#8B5CF6]">
              ABOUT
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="h-px w-8 bg-[#24272A]" />

              <span className="text-xs text-[#555B61]">A little about me</span>
            </div>
          </div>

          {/* Intro */}
          <div>
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#F5F5F5] sm:text-4xl lg:text-5xl">
              I like building things that are{" "}
              <span className="text-[#A78BFA]">
                useful, fast, and easy to understand.
              </span>
            </h2>

            <div className="mt-7 max-w-2xl space-y-5 text-base leading-7 text-[#777D84]">
              <p>
                I&apos;m a frontend engineer who enjoys turning ideas and
                product requirements into polished web experiences.
              </p>

              <p>
                At Peoplebox.ai, I work across product areas including Goals,
                Surveys, Reviews, Business Review, and AI-powered workflows.
                I&apos;ve also built independent full-stack projects where I get
                to work across the entire product experience.
              </p>

              <p>
                I care about the details—from how a component is structured to
                how quickly a data-heavy page responds to a user interaction.
              </p>
            </div>

            {/* Quick Links */}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#work"
                className="group flex items-center gap-2 text-sm font-medium text-[#C5C8CC] transition-colors hover:text-white"
              >
                Explore my work
                <ArrowUpRight
                  size={15}
                  className="text-[#8B5CF6] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              <span className="text-[#303338]">/</span>

              <a
                href="#contact"
                className="group flex items-center gap-2 text-sm font-medium text-[#C5C8CC] transition-colors hover:text-white"
              >
                Get in touch
                <ArrowUpRight
                  size={15}
                  className="text-[#8B5CF6] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Principles */}
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-[#24272A] bg-[#24272A] md:grid-cols-3">
          {principles.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group bg-[#0D0F11] p-7 transition-colors duration-300 hover:bg-[#111315] sm:p-8"
              >
                {/* Top Row */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#555B61]">{item.number}</span>

                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#24272A] bg-white/[0.02] transition-colors duration-300 group-hover:border-[#8B5CF6]/30 group-hover:bg-[#8B5CF6]/5">
                    <Icon
                      size={17}
                      className="text-[#777D84] transition-colors duration-300 group-hover:text-[#A78BFA]"
                    />
                  </div>
                </div>

                {/* Content */}
                <h3 className="mt-12 text-base font-medium text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#6B7178] transition-colors duration-300 group-hover:text-[#777D84]">
                  {item.description}
                </p>

                {/* Hover Line */}
                <div className="mt-7 h-px w-0 bg-[#8B5CF6] transition-all duration-500 group-hover:w-10" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;
