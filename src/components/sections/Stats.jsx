import { motion } from "framer-motion";

const stats = [
  {
    value: "1.5+",
    label: "Years experience",
    description: "Building production web applications",
  },
  {
    value: "20+",
    label: "Reusable components",
    description: "Designed for scalable frontend systems",
  },
  {
    value: "30+",
    label: "REST APIs",
    description: "Integrated across product workflows",
  },
  {
    value: "2",
    label: "Full-stack projects",
    description: "Built from idea to deployment",
  },
];

function Stats() {
  return (
    <section className="relative border-y border-[#24272A] bg-[#08090A] px-5 sm:px-8 section-fade">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              whileHover={{
                backgroundColor: "rgba(139, 92, 246, 0.04)",
              }}
              className={`group relative px-4 py-8 transition-colors duration-300 sm:px-6 sm:py-10 ${
                index < stats.length - 1 ? "border-r border-[#24272A]" : ""
              } ${index === 1 ? "max-lg:border-r-0" : ""} ${
                index === 2 ? "max-lg:border-t border-[#24272A]" : ""
              } ${index === 3 ? "max-lg:border-t border-[#24272A]" : ""}`}
            >
              {/* Purple Hover Accent */}
              <div className="absolute left-0 top-0 h-px w-0 bg-[#8B5CF6] transition-all duration-300 group-hover:w-full" />

              {/* Number */}
              <p className="text-3xl font-semibold tracking-[-0.04em] text-white transition-colors duration-300 group-hover:text-[#A78BFA] sm:text-4xl">
                {stat.value}
              </p>

              {/* Label */}
              <p className="mt-2 text-sm font-medium text-[#C5C8CC] transition-colors duration-300 group-hover:text-white">
                {stat.label}
              </p>

              {/* Description */}
              <p className="mt-1.5 text-xs leading-5 text-[#555B61] transition-colors duration-300 group-hover:text-[#777D84]">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
