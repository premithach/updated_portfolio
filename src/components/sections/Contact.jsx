import { ArrowUp, ArrowUpRight, Download } from "lucide-react";
import { RESUME_FILENAME, RESUME_HREF, absoluteUrl, profiles } from "../../constants/site";

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="px-5 pt-8 pb-5 sm:px-8 lg:pt-12">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-3xl bg-[#302a24] p-5 text-[#f7f5ef] sm:p-9 lg:p-10">
          <h2 id="contact-heading" className="font-serif text-4xl tracking-tight sm:text-5xl">Get in touch</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#e5dbcf]">For software engineering roles and project inquiries, send me an email or connect on LinkedIn.</p>
          <a href={`mailto:${profiles.email}`} className="mt-5 inline-flex min-h-11 max-w-full items-center gap-2 text-base font-medium underline decoration-[#ad8d77] underline-offset-4 transition-colors hover:text-[#f5c7ae] focus-visible:outline-[#efb393] sm:text-lg">
            <span className="min-w-0 wrap-anywhere">{profiles.email}</span> <ArrowUpRight size={16} aria-hidden="true" className="shrink-0" />
          </a>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 text-base text-[#59564d]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href={profiles.github} target="_blank" rel="noreferrer" className="flex min-h-11 items-center underline-offset-4 hover:text-[#984c34] hover:underline">GitHub</a>
            <a href={profiles.linkedin} target="_blank" rel="noreferrer" className="flex min-h-11 items-center underline-offset-4 hover:text-[#984c34] hover:underline">LinkedIn</a>
            <a href={absoluteUrl("/")} className="flex min-h-11 items-center underline-offset-4 hover:text-[#984c34] hover:underline">Portfolio</a>
            <a href={RESUME_HREF} download={RESUME_FILENAME} className="inline-flex min-h-11 items-center gap-1.5 underline-offset-4 hover:text-[#984c34] hover:underline"><Download size={15} aria-hidden="true" /> Resume</a>
          </div>
          <a href="#top" className="inline-flex min-h-11 items-center gap-1.5 underline-offset-4 hover:text-[#984c34] hover:underline">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
