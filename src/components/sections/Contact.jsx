import { ArrowUp, ArrowUpRight, Download } from "lucide-react";
import { RESUME_FILENAME, RESUME_HREF, absoluteUrl, profiles } from "../../constants/site";

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="px-5 pt-8 pb-5 sm:px-8 lg:pt-12">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-3xl bg-[#302a24] p-6 text-[#f7f5ef] sm:p-10">
          <h2 id="contact-heading" className="font-serif text-4xl tracking-tight sm:text-5xl">Get in touch</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#e5dbcf]">For software engineering roles and project inquiries, send me an email or connect on LinkedIn.</p>
          <a href={`mailto:${profiles.email}`} className="mt-4 inline-flex max-w-full items-center gap-2 break-all text-sm font-medium underline underline-offset-4 focus-visible:outline-[#efb393] sm:text-base">
            {profiles.email} <ArrowUpRight size={16} aria-hidden="true" className="shrink-0" />
          </a>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-4 py-5 text-sm text-[#59564d]">
          <div className="flex flex-wrap gap-x-5 gap-y-3">
            <a href={profiles.github} target="_blank" rel="noreferrer" className="hover:text-[#984c34]">GitHub</a>
            <a href={profiles.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#984c34]">LinkedIn</a>
            <a href={absoluteUrl("/")} className="hover:text-[#984c34]">Portfolio</a>
            <a href={RESUME_HREF} download={RESUME_FILENAME} className="inline-flex items-center gap-1.5 hover:text-[#984c34]"><Download size={15} aria-hidden="true" /> Resume</a>
          </div>
          <a href="#top" className="inline-flex items-center gap-1.5 hover:text-[#984c34]">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
