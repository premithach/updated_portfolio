import { motion } from "framer-motion";
import { ArrowUpRight, Mail, FileText } from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const links = [
  {
    label: "GitHub",
    href: "https://github.com/premithach",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/premitha/",
    icon: FaLinkedinIn,
  },
  {
    label: "Email",
    href: "mailto:premithachennupati@gmail.com",
    icon: Mail,
  },
];

function Contact() {
  return (
    <section
      id="contact"
      className="section-fade relative overflow-hidden bg-[#08090A] px-5 pb-8 pt-16 sm:px-8 lg:pt-20"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-[450px] w-[700px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-[#24272A] bg-[#0D0F11] px-6 py-16 text-center sm:px-10 sm:py-20 lg:px-20"
        >
          {/* Decorative Grid */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:40px_40px]" />

          <div className="relative">
            <p className="text-xs font-medium tracking-[0.2em] text-[#8B5CF6]">
              GET IN TOUCH
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.045em] text-[#F5F5F5] sm:text-5xl lg:text-6xl">
              Let&apos;s build something{" "}
              <span className="text-[#A78BFA]">great.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#777D84]">
              I&apos;m always interested in working on thoughtful products,
              solving interesting frontend problems, and learning along the way.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {/* Email */}
              <a
                href="mailto:premithachennupati@gmail.com"
                className="group flex items-center gap-2 rounded-xl bg-[#8B5CF6] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#7C3AED] hover:shadow-[0_0_30px_rgba(139,92,246,0.2)]"
              >
                <Mail size={16} />
                Get in touch
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              {/* Resume */}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-xl border border-[#24272A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#8B5CF6]/40 hover:bg-[#8B5CF6]/5"
              >
                <FileText size={16} />
                View Resume
              </a>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="border-t border-[#24272A] py-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            {/* Brand */}
            <div>
              <p className="text-sm font-semibold text-white">
                Premitha Chennupati
              </p>

              <p className="mt-1 text-xs text-[#555B61]">Frontend Engineer</p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2">
              {links.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.label === "Email" ? undefined : "_blank"}
                    rel={link.label === "Email" ? undefined : "noreferrer"}
                    aria-label={link.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#24272A] text-[#777D84] transition-all duration-200 hover:border-[#8B5CF6]/30 hover:bg-[#8B5CF6]/5 hover:text-white"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>

            {/* Copyright */}
            <p className="text-xs text-[#555B61]">
              © {new Date().getFullYear()} Premitha Chennupati
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
