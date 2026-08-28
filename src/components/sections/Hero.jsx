import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[600px] scroll-mt-28 overflow-hidden bg-[#08090A] px-5 pb-14 pt-28 sm:px-8 lg:min-h-[650px] lg:px-8 lg:pb-16 lg:pt-28"
    >
      {/* Background Grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.025] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:60px_60px]" />

      {/* Main Glow */}
      <div className="pointer-events-none absolute left-1/2 top-[20%] h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/10 blur-[150px]" />

      {/* Small Accent Glow */}
      <div className="pointer-events-none absolute right-[-150px] top-[45%] h-[350px] w-[350px] rounded-full bg-[#8B5CF6]/5 blur-[120px]" />

      {/* Main Container */}
      <div className="relative mx-auto w-full max-w-6xl">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* -----------------------------------------
              Left Content
          ----------------------------------------- */}
          <div>
            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 flex items-center gap-2"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>

              <span className="text-xs font-medium tracking-wide text-[#777D84]">
                Frontend Engineer
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="max-w-4xl text-4xl font-semibold leading-[0.98] tracking-[-0.055em] text-[#F5F5F5] sm:text-6xl lg:text-7xl"
            >
              I build interfaces
              <br />
              that <span className="text-[#A78BFA]">feel effortless.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-6 max-w-xl text-base leading-7 text-[#777D84] sm:text-lg"
            >
              I&apos;m Premitha, a frontend engineer specializing in React and
              modern JavaScript. I build scalable, responsive product
              experiences with a focus on performance, clean architecture, and
              thoughtful UX.
            </motion.p>

            {/* Tech Pills */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-5 flex flex-wrap gap-2"
            >
              {["React", "JavaScript", "Redux Toolkit", "REST APIs"].map(
                (technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-[#24272A] bg-white/[0.02] px-3 py-1.5 text-[11px] text-[#92979D] transition-colors duration-300 hover:border-[#8B5CF6]/30 hover:text-white"
                  >
                    {technology}
                  </span>
                ),
              )}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-6 flex flex-col gap-3 sm:flex-row"
            >
              {/* View Work */}
              <a
                href="#work"
                className="group flex items-center justify-center gap-2 rounded-xl bg-[#8B5CF6] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#7C3AED] hover:shadow-[0_0_30px_rgba(139,92,246,0.2)]"
              >
                View my work
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              {/* Get In Touch */}
              <a
                href="mailto:premithachennupati@gmail.com"
                className="flex items-center justify-center gap-2 rounded-xl border border-[#24272A] px-5 py-3 text-sm font-semibold text-[#C5C8CC] transition-all duration-300 hover:border-[#8B5CF6]/30 hover:bg-[#8B5CF6]/5 hover:text-white"
              >
                <Mail size={15} />
                Get in touch
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-7 flex items-center gap-4"
            >
              <span className="h-px w-8 bg-[#24272A]" />

              {/* GitHub */}
              <a
                href="https://github.com/premithach"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-[#555B61] transition-colors hover:text-white"
              >
                <FaGithub size={17} />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/premitha/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-[#555B61] transition-colors hover:text-white"
              >
                <FaLinkedinIn size={17} />
              </a>

              <span className="text-xs text-[#303338]">Based in India</span>
            </motion.div>
          </div>

          {/* -----------------------------------------
              Right Visual
          ----------------------------------------- */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="relative hidden lg:block"
          >
            <div className="relative mx-auto aspect-square max-w-[430px]">
              {/* Outer Ring */}
              <div className="absolute inset-0 rounded-full border border-[#24272A]" />

              {/* Inner Ring */}
              <div className="absolute inset-10 rounded-full border border-[#24272A]/70" />

              {/* Glow */}
              <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B5CF6]/10 blur-[80px]" />

              {/* Center */}
              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-1/2 top-1/2 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl border border-[#8B5CF6]/30 bg-[#0D0F11] shadow-2xl"
              >
                <div className="text-center">
                  <p className="text-4xl font-semibold tracking-[-0.06em] text-white">
                    PC
                  </p>

                  <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#8B5CF6]">
                    Frontend
                  </p>
                </div>
              </motion.div>

              {/* React Card */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-0 top-24 rounded-xl border border-[#24272A] bg-[#0D0F11]/90 px-4 py-3 shadow-xl backdrop-blur-xl"
              >
                <p className="text-[10px] text-[#555B61]">Building with</p>

                <p className="mt-1 text-xs font-medium text-white">React</p>
              </motion.div>

              {/* Performance Card */}
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-24 right-0 rounded-xl border border-[#24272A] bg-[#0D0F11]/90 px-4 py-3 shadow-xl backdrop-blur-xl"
              >
                <p className="text-[10px] text-[#555B61]">Focused on</p>

                <p className="mt-1 text-xs font-medium text-white">
                  Performance
                </p>
              </motion.div>

              {/* Experience Card */}
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute right-10 top-8 rounded-xl border border-[#24272A] bg-[#0D0F11]/90 px-4 py-3 shadow-xl backdrop-blur-xl"
              >
                <p className="text-[10px] text-[#555B61]">Experience</p>

                <p className="mt-1 text-xs font-medium text-white">
                  1.5+ years
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
        {/* Scroll Indicator */}
        <motion.a
          href="#work"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#555B61] transition-colors hover:text-white lg:flex"
        >
          <span className="text-[9px] uppercase tracking-[0.2em]">Scroll</span>

          <ArrowDown size={14} className="animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}

export default Hero;
