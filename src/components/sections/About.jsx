import { PROJECTS_LINK } from "../../constants/pages";
import { motion } from "framer-motion";
import { Code2, Lightbulb, Layers3, ArrowUpRight } from "lucide-react";

const principles = [
  {
    icon: Code2,
    number: "01",
    title: "Start with the problem",
    description:
      "I like understanding who a feature is for and what they need before deciding how the interface should work.",
  },
  {
    icon: Layers3,
    number: "02",
    title: "Mind the small things",
    description:
      "Clear feedback, thoughtful loading states, and careful edge cases can make a complicated workflow feel straightforward.",
  },
  {
    icon: Lightbulb,
    number: "03",
    title: "Keep learning by making",
    description:
      "Side projects give me room to try ideas, work across the stack, and learn something new with every build.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#f7f5ef] px-5 py-12 sm:px-8 lg:py-14"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-[-250px] top-1/3 h-[450px] w-[450px] rounded-full bg-[#b66043]/5 blur-[130px]" />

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
            <p className="text-xs font-medium tracking-[0.2em] text-[#b66043]">
              ABOUT
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="h-px w-8 bg-[#ded9ce]" />

              <span className="text-xs text-[#8a867b]">A bit about how I work</span>
            </div>
          </div>

          {/* Intro */}
          <div>
            <h2 className="font-serif text-3xl font-normal leading-tight tracking-[-0.04em] text-[#292923] sm:text-4xl lg:text-5xl">
              I care about making software feel clear, useful, and dependable.
            </h2>

            <div className="mt-7 max-w-2xl space-y-5 text-base leading-7 text-[#77746c]">
              <p>
                At Peoplebox, I work across Goals, Surveys, and Reviews. I’ve built AI-assisted goal creation and validation with NOVA AI and live agent updates through AG-UI, while also making data-heavy pages faster and automating key user journeys with Playwright.
              </p>

              <p>
                I like seeing an idea through—from the first sketch to release—and taking care with the details that make it feel natural to use. Outside work, I build projects of my own, including Pantry at Home, QueueLess, and ApplyFlow.
              </p>
            </div>

            {/* Quick Links */}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={PROJECTS_LINK}
                className="group flex items-center gap-2 text-sm font-medium text-[#4c4a43] transition-colors hover:text-[#292923]"
              >
                Explore my work
                <ArrowUpRight
                  size={15}
                  className="text-[#b66043] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              <span className="text-[#c5bfb3]">/</span>

              <a
                href="#contact"
                className="group flex items-center gap-2 text-sm font-medium text-[#4c4a43] transition-colors hover:text-[#292923]"
              >
                Get in touch
                <ArrowUpRight
                  size={15}
                  className="text-[#b66043] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Principles */}
        <div className="mt-12 grid gap-3 md:grid-cols-3">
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
                className="group rounded-2xl bg-[#f1eee6] p-7 transition-colors duration-300 hover:bg-[#ebe6dc] sm:p-8"
              >
                {/* Top Row */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#8a867b]">{item.number}</span>

                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#ded9ce] bg-[#e9e5dc] transition-colors duration-300 group-hover:border-[#b66043]/30 group-hover:bg-[#b66043]/5">
                    <Icon
                      size={17}
                      className="text-[#77746c] transition-colors duration-300 group-hover:text-[#a6533a]"
                    />
                  </div>
                </div>

                {/* Content */}
                <h3 className="mt-12 text-base font-medium text-[#292923]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#79766d] transition-colors duration-300 group-hover:text-[#77746c]">
                  {item.description}
                </p>

                {/* Hover Line */}
                <div className="mt-7 h-px w-0 bg-[#b66043] transition-all duration-500 group-hover:w-10" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;
