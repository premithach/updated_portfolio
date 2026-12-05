import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Layers3,
  Gauge,
  Server,
  Sparkles,
  FlaskConical,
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
        name: "React.js",
        description: "Component-driven product development",
      },
      {
        name: "JavaScript (ES6+)",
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
        name: "HTML5 & CSS3",
        description: "Responsive and accessible interfaces",
      },
      {
        name: "SCSS",
        description: "Structured and maintainable styling",
      },
      {
        name: "TypeScript",
        description: "Typed frontend application development",
      },
      {
        name: "Tailwind CSS",
        description: "Utility classes for layout and styling",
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
        name: "Python",
        description: "Scripting and application development",
      },
      {
        name: "REST APIs",
        description: "Designing and consuming application APIs",
      },
      {
        name: "FastAPI",
        description: "Building REST APIs with Python",
      },
      {
        name: "SQL",
        description: "Querying and working with relational data",
      },
      {
        name: "PostgreSQL",
        description: "Relational storage for application data",
      },
    ],
  },
  {
    id: "ai",
    label: "AI & ML",
    icon: Sparkles,
    skills: [
      {
        name: "Large Language Models (LLMs)",
        description: "Generating structured test cases from requirements",
      },
      {
        name: "OpenAI API",
        description: "Integrating model responses into application workflows",
      },
      {
        name: "Prompt Engineering",
        description: "Guiding model outputs with instructions and examples",
      },
      {
        name: "Retrieval-Augmented Generation (RAG)",
        description: "Grounding model responses in retrieved application context",
      },
    ],
  },
  {
    id: "testing",
    label: "Testing",
    icon: FlaskConical,
    skills: [
      {
        name: "Playwright",
        description: "Automating browser workflows",
      },
      {
        name: "Vitest",
        description: "Running frontend unit tests",
      },
      {
        name: "Unit Testing",
        description: "Checking component and utility behavior in isolation",
      },
      {
        name: "End-to-End Testing (E2E)",
        description: "Verifying complete user journeys",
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
      {
        name: "Docker & AWS",
        description: "Containers and cloud infrastructure",
      },
      {
        name: "Azure",
        description: "Cloud platform and development tools",
      },
      {
        name: "CI/CD",
        description: "Build and delivery workflows",
      },
      {
        name: "Agile & Scrum",
        description: "Collaborative product development",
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
      className="relative overflow-hidden bg-[#f7f5ef] px-5 pt-10 pb-14 sm:px-8 lg:pt-12 lg:pb-16"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute right-[-250px] top-1/4 h-[500px] w-[500px] rounded-full bg-[#b66043]/[0.025] blur-[140px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#b66043]">
            ENGINEERING
          </p>

          <h2 className="font-serif text-4xl font-normal tracking-[-0.04em] text-[#292923] sm:text-5xl">
            My everyday toolkit.
          </h2>

          <p className="mt-4 text-base leading-7 text-[#69675f]">
            The technologies I reach for most, picked up through building products with real people and real constraints.
          </p>
        </motion.div>

        {/* Category Navigation */}
        <div className="mt-7">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = category.id === activeCategory;

              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-medium transition-all duration-300 ${
                    isActive
                      ? "border-[#b66043]/40 bg-[#b66043]/10 text-[#a6533a]"
                      : "border-[#ded9ce] bg-[#f1eee6] text-[#79766d] hover:border-[#b66043]/20 hover:text-[#292923]"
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
          className="mt-5 overflow-hidden rounded-3xl bg-[#f1eee6]"
        >
          {/* Panel Header */}
          <div className="flex items-center justify-between px-6 py-5 sm:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#b66043]/20 bg-[#b66043]/5">
                <ActiveIcon size={17} className="text-[#a6533a]" />
              </div>

              <div>
                <p className="text-sm font-medium text-[#292923]">{active.label}</p>

                <p className="mt-0.5 text-[11px] text-[#8a867b]">
                  {active.skills.length} capabilities
                </p>
              </div>
            </div>

            <span className="hidden text-[10px] uppercase tracking-[0.15em] text-[#8a867b] sm:block">
              Selected toolkit
            </span>
          </div>

          {/* Skills Grid */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {active.skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                }}
                className="group relative rounded-xl bg-[#f7f5ef] p-6 transition-colors duration-300 hover:bg-[#ebe6dc]"
              >
                {/* Skill */}
                <h3 className="text-sm font-medium text-[#292923]">
                  {skill.name}
                </h3>

                {/* Description */}
                <p className="mt-2 text-xs leading-5 text-[#62676D] transition-colors duration-300 group-hover:text-[#77746c]">
                  {skill.description}
                </p>

                {/* Hover Accent */}
                <div className="mt-5 h-px w-0 bg-[#b66043] transition-all duration-300 group-hover:w-8" />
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
          className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#ded9ce] bg-[#ece8df] p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8"
        >
          <div>
            <p className="text-sm font-medium text-[#292923]">
              Always learning, always refining.
            </p>

            <p className="mt-1 text-xs text-[#62676D]">
              I care more about choosing the right tool for the problem than
              collecting technologies.
            </p>
          </div>

          <a
            href="#contact"
            className="group flex shrink-0 items-center gap-2 text-xs font-medium text-[#a6533a] transition-colors hover:text-[#292923]"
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
