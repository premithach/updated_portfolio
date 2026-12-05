import { BriefcaseBusiness, FolderKanban } from "lucide-react";
import { EXPERIENCE_LINK, PROJECTS_LINK } from "../../constants/pages";
import Experience from "./Experience";
import Projects from "./Projects";

const views = [
  { label: "Projects", href: PROJECTS_LINK, icon: FolderKanban },
  { label: "Experience", href: EXPERIENCE_LINK, icon: BriefcaseBusiness },
];

function WorkShowcase({ activeWork }) {
  return (
    <section id="work-showcase" aria-labelledby="work-heading" className="relative pt-8 sm:pt-10">
      {views.map(({ href }) => (
        <span
          key={href}
          id={href.slice(1)}
          aria-hidden="true"
          className="absolute top-0 scroll-mt-16"
        />
      ))}

      <div className="px-5 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 id="work-heading" className="mb-4 font-serif text-4xl tracking-[-0.04em] text-[#292923] sm:text-5xl">
            Work
          </h2>
          <nav aria-label="Work views">
            <div className="inline-flex max-w-full rounded-2xl border border-[#ded9ce] bg-[#eeeae1] p-1">
              {views.map(({ label, href, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  aria-current={activeWork === href ? "true" : undefined}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors sm:px-4 ${
                    activeWork === href
                      ? "bg-[#f7f5ef] text-[#a6533a] shadow-sm"
                      : "text-[#69675f] hover:text-[#292923]"
                  }`}
                >
                  <Icon size={16} aria-hidden="true" />
                  {label}
                </a>
              ))}
            </div>
          </nav>
        </div>
      </div>

      {activeWork === EXPERIENCE_LINK ? <Experience /> : <Projects />}
    </section>
  );
}

export default WorkShowcase;
