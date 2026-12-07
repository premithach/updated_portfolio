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
        <div className="contact-surface comic-panel grid gap-6 bg-raised p-5 sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center lg:p-10">
          <div className="min-w-0">
            <h2 id="contact-heading" className="comic-heading font-display text-4xl font-semibold tracking-tight text-heading sm:text-5xl">Get in touch</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-body-copy">I’m available to start immediately. Email me about software engineering roles or project inquiries.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={`mailto:${profiles.email}`} className="portfolio-action comic-control max-w-full rounded-lg bg-action-fill px-4 font-semibold text-action-ink hover:bg-action-hover">
                <span className="min-w-0 wrap-anywhere">{profiles.email}</span>
                <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
              </a>
              <button type="button" onClick={copyEmail} className="portfolio-action comic-control rounded-lg border border-line-strong bg-well px-4 font-semibold text-heading hover:bg-explorer-wash">
                {copyState === "Email address copied." ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                Copy email
              </button>
            </div>
            <p className="mt-2 min-h-5 text-sm leading-5 text-signal" role="status">{copyState}</p>
          </div>
          <img
            src="/contact-mascots.webp"
            alt=""
            width="600"
            height="400"
            loading="lazy"
            decoding="async"
            className="mx-auto h-auto w-40 max-w-full md:w-52 lg:w-60"
          />
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 text-sm text-body-copy">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href={profiles.github} target="_blank" rel="noreferrer" className="flex min-h-11 items-center hover:text-signal">GitHub</a>
            <a href={profiles.linkedin} target="_blank" rel="noreferrer" className="flex min-h-11 items-center hover:text-signal">LinkedIn</a>
            <a href={absoluteUrl("/")} className="flex min-h-11 items-center hover:text-signal">Portfolio</a>
            <a href={RESUME_HREF} download={RESUME_FILENAME} className="inline-flex min-h-11 items-center gap-1.5 hover:text-signal"><Download size={15} aria-hidden="true" /> Resume</a>
          </div>
          <a href="#top" className="inline-flex min-h-11 items-center gap-1.5 hover:text-signal">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
