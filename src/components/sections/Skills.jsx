import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Layers3,
  Gauge,
  Server,
  Wrench,
  ArrowUpRight,
} from "lucide-react";

const categories = [
  {
    id: "frontend",
    label: "Frontend",
    icon: Code2,
    skills: [
      {
        name: "React",
        description: "Component-driven product development",
      },
      {
        name: "JavaScript",
        description: "Modern ES6+ application development",
      },
      {
        name: "Redux Toolkit",
        description: "Scalable application state management",
      },
      {
        name: "React Router",
        description: "Client-side routing and navigation",
      },
      {
        name: "HTML & CSS",
        description: "Responsive and accessible interfaces",
      },
      {
        name: "SCSS",
        description: "Structured and maintainable styling",
      },
    ],
  },
  {
    id: "architecture",
    label: "Architecture",
    icon: Layers3,
    skills: [
      {
        name: "Reusable Components",
        description: "Shared UI patterns and component systems",
      },
      {
        name: "State Management",
        description: "Predictable and scalable application state",
      },
      {
        name: "REST APIs",
        description: "Frontend API integration and data workflows",
      },
      {
        name: "Responsive Design",
        description: "Interfaces across desktop and mobile",
      },
      {
        name: "Lazy Loading",
        description: "Load resources when they are needed",
      },
      {
        name: "Code Splitting",
        description: "Smaller bundles and faster application loading",
      },
    ],
  },
  {
    id: "performance",
    label: "Performance",
    icon: Gauge,
    skills: [
      {
        name: "Memoization",
        description: "Reducing unnecessary calculations and renders",
      },
      {
        name: "Virtualization",
        description: "Efficient rendering of large datasets",
      },
      {
        name: "Server-side Pagination",
        description: "Efficient data loading for enterprise workflows",
      },
      {
        name: "Render Optimization",
        description: "Improving responsiveness under complex interactions",
      },
      {
        name: "Chrome DevTools",
        description: "Debugging and frontend performance analysis",
      },
      {
        name: "Unit Testing",
        description: "Testing application behavior with Vitest",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend & Data",
    icon: Server,
    skills: [
      {
        name: "Node.js",
        description: "Backend services and API development",
      },
      {
        name: "Ruby on Rails",
        description: "Backend development for application workflows",
      },
      {
        name: "MySQL",
        description: "Relational data modeling and queries",
      },
      {
        name: "REST APIs",
        description: "Designing and consuming application APIs",
      },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    icon: Wrench,
    skills: [
      {
        name: "Git",
        description: "Version control and collaborative development",
      },
      {
        name: "GitHub",
        description: "Code collaboration and project management",
      },
      {
        name: "Figma",
        description: "Design collaboration and UI implementation",
      },
      {
        name: "Linux",
        description: "Development and command-line workflows",
      },
      {
        name: "Prettier",
        description: "Consistent code formatting",
      },
    ],
  },
];

function Skills() {
  const [activeCategory, setActiveCategory] = useState("frontend");

  const active =
    categories.find((category) => category.id === activeCategory) ||
    categories[0];

  const ActiveIcon = active.icon;

  return (
    <section
      id="skills"
      className="section-fade relative overflow-hidden bg-[#08090A] px-5 py-16 sm:px-8 lg:py-20"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute right-[-250px] top-1/4 h-[500px] w-[500px] rounded-full bg-[#8B5CF6]/5 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#8B5CF6]">
            ENGINEERING
          </p>

          <h2 className="text-4xl font-semibold tracking-[-0.04em] text-[#F5F5F5] sm:text-5xl">
            Tools I use to build.
          </h2>

          <p className="mt-4 text-base leading-7 text-[#92979D]">
            A practical toolkit shaped by building production applications,
            solving performance problems, and working across the product
            lifecycle.
          </p>
        </motion.div>

        {/* Category Navigation */}
        <div className="mt-9 overflow-x-auto pb-2">
          <div className="flex min-w-max gap-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = category.id === activeCategory;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-medium transition-all duration-300 ${
                    isActive
                      ? "border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-[#C4B5FD]"
                      : "border-[#24272A] bg-[#0D0F11] text-[#6B7178] hover:border-[#8B5CF6]/20 hover:text-white"
                  }`}
                >
                  <Icon size={14} />

                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Panel */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-5 overflow-hidden rounded-3xl border border-[#24272A] bg-[#0D0F11]"
        >
          {/* Panel Header */}
          <div className="flex items-center justify-between border-b border-[#24272A] px-6 py-5 sm:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#8B5CF6]/20 bg-[#8B5CF6]/5">
                <ActiveIcon size={17} className="text-[#A78BFA]" />
              </div>

              <div>
                <p className="text-sm font-medium text-white">{active.label}</p>

                <p className="mt-0.5 text-[11px] text-[#555B61]">
                  {active.skills.length} capabilities
                </p>
              </div>
            </div>

            <span className="hidden text-[10px] uppercase tracking-[0.15em] text-[#555B61] sm:block">
              Selected toolkit
            </span>
          </div>

          {/* Skills Grid */}
          <div className="grid gap-px bg-[#24272A] sm:grid-cols-2 lg:grid-cols-3">
            {active.skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                }}
                className="group relative bg-[#0D0F11] p-6 transition-colors duration-300 hover:bg-[#111315]"
              >
                {/* Number */}
                <span className="text-[10px] text-[#3F4246]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Skill */}
                <h3 className="mt-6 text-sm font-medium text-white">
                  {skill.name}
                </h3>

                {/* Description */}
                <p className="mt-2 text-xs leading-5 text-[#62676D] transition-colors duration-300 group-hover:text-[#777D84]">
                  {skill.description}
                </p>

                {/* Hover Accent */}
                <div className="mt-5 h-px w-0 bg-[#8B5CF6] transition-all duration-300 group-hover:w-8" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#24272A] bg-white/[0.015] p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8"
        >
          <div>
            <p className="text-sm font-medium text-white">
              Always learning, always refining.
            </p>

            <p className="mt-1 text-xs text-[#62676D]">
              I care more about choosing the right tool for the problem than
              collecting technologies.
            </p>
          </div>

          <a
            href="#contact"
            className="group flex shrink-0 items-center gap-2 text-xs font-medium text-[#A78BFA] transition-colors hover:text-white"
          >
            Let&apos;s connect
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
