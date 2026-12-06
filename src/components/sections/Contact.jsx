import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { RESUME_FILENAME, RESUME_HREF, absoluteUrl, profiles } from "../../constants/site";

function Contact() {
  const [copyState, setCopyState] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profiles.email);
      setCopyState("Email address copied.");
    } catch {
      setCopyState("Use the email link to open your mail app.");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="px-5 pt-9 pb-5 sm:px-8 lg:pt-14">
      <div className="mx-auto max-w-6xl">
        <div className="contact-surface grid gap-6 rounded-2xl border border-[#526b45] bg-[#1a261b] p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:p-10">
          <div>
            <h2 id="contact-heading" className="font-display text-4xl font-semibold tracking-tight text-[#edf1e8] sm:text-5xl">Get in touch</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#c3cfc1]">I’m available to start immediately. Email me about software engineering roles or project inquiries.</p>
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap gap-2">
              <a href={`mailto:${profiles.email}`} className="portfolio-action max-w-full rounded-lg bg-[#c9f66f] px-4 font-semibold text-[#172009] hover:bg-[#e0ff96]">
                <span className="min-w-0 wrap-anywhere">{profiles.email}</span>
                <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
              </a>
              <button type="button" onClick={copyEmail} className="portfolio-action rounded-lg border border-[#526b45] bg-[#172019] px-4 font-semibold text-[#edf1e8] hover:bg-[#253521]">
                {copyState === "Email address copied." ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                Copy email
              </button>
            </div>
            <p className="mt-2 min-h-5 text-sm leading-5 text-[#d5f781]" role="status">{copyState}</p>
          </div>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 text-sm text-[#bdc8bd]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href={profiles.github} target="_blank" rel="noreferrer" className="flex min-h-11 items-center hover:text-[#c9f66f]">GitHub</a>
            <a href={profiles.linkedin} target="_blank" rel="noreferrer" className="flex min-h-11 items-center hover:text-[#c9f66f]">LinkedIn</a>
            <a href={absoluteUrl("/")} className="flex min-h-11 items-center hover:text-[#c9f66f]">Portfolio</a>
            <a href={RESUME_HREF} download={RESUME_FILENAME} className="inline-flex min-h-11 items-center gap-1.5 hover:text-[#c9f66f]"><Download size={15} aria-hidden="true" /> Resume</a>
          </div>
          <a href="#top" className="inline-flex min-h-11 items-center gap-1.5 hover:text-[#c9f66f]">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
