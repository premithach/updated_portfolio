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
    value: "3",
    label: "Full-stack projects",
    description: "Product ideas brought to life",
  },
];

function Stats() {
  return (
    <section className="relative bg-[#eeeae1] px-5 sm:px-8">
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
              className="group relative px-4 py-8 transition-colors duration-300 sm:px-6 sm:py-10"
            >
              {/* Accent line on hover */}
              <div className="absolute left-0 top-0 h-px w-0 bg-[#b66043] transition-all duration-300 group-hover:w-full" />

              {/* Number */}
              <p className="font-serif text-3xl tracking-[-0.04em] text-[#292923] transition-colors duration-300 group-hover:text-[#b66043] sm:text-4xl">
                {stat.value}
              </p>

              {/* Label */}
              <p className="mt-2 text-sm font-medium text-[#4c4a43]">
                {stat.label}
              </p>

              {/* Description */}
              <p className="mt-1.5 text-xs leading-5 text-[#77746c]">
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
