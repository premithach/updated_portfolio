import { motion } from "framer-motion";
import { ArrowUpRight, Mail, FileText } from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { RESUME_FILENAME, RESUME_HREF } from "../../constants/site";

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
      className="relative overflow-hidden bg-[#f7f5ef] px-5 pb-8 pt-12 sm:px-8 lg:pt-14"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-[450px] w-[700px] -translate-x-1/2 rounded-full bg-[#b66043]/[0.025] blur-[150px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl bg-[#f1eee6] px-6 py-16 text-center sm:px-10 sm:py-20 lg:px-20"
        >
          {/* Decorative Grid */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:40px_40px]" />

          <div className="relative">
            <p className="text-xs font-medium tracking-[0.2em] text-[#b66043]">
              GET IN TOUCH
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl font-normal tracking-[-0.045em] text-[#292923] sm:text-5xl lg:text-6xl">
              Have a good one in mind?
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#77746c]">
              I’m always happy to talk about thoughtful products, frontend work, or a new idea. Drop me a note.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {/* Email */}
              <a
                href="mailto:premithachennupati@gmail.com"
                className="group flex items-center gap-2 rounded-full bg-[#b66043] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#984c34]"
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
                href={RESUME_HREF}
                download={RESUME_FILENAME}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-xl border border-[#ded9ce] px-5 py-3 text-sm font-semibold text-[#292923] transition-colors hover:border-[#b66043]/40 hover:bg-[#b66043]/5"
              >
                <FileText size={16} />
                Premitha Chennupati Resume
              </a>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="py-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            {/* Brand */}
            <div>
              <p className="text-sm font-semibold text-[#292923]">
                Premitha Chennupati
              </p>

              <p className="mt-1 text-xs text-[#8a867b]">Frontend Engineer</p>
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
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#ded9ce] text-[#77746c] transition-all duration-200 hover:border-[#b66043]/30 hover:bg-[#b66043]/5 hover:text-[#292923]"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>

            {/* Copyright */}
            <p className="text-xs text-[#8a867b]">
              © {new Date().getFullYear()} Premitha Chennupati
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
