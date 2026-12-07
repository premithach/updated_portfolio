import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Download, Sparkles } from "lucide-react";
import { RESUME_FILENAME, RESUME_HREF, profiles } from "../../constants/site";
import WorkExplorer from "./WorkExplorer";

const cartoonStyles = [
  { value: "comic", label: "Comic", artwork: "/portfolio-mascots.webp" },
  { value: "pixel", label: "Pixel Arcade", artwork: "/portfolio-mascots-pixel.webp" },
  { value: "storybook", label: "Storybook", artwork: "/portfolio-mascots-storybook.webp" },
  { value: "sticker-club", label: "Sticker Club", artwork: "/portfolio-mascots-sticker-club.webp" },
];

function Hero() {
  const [cartoonStyle, setCartoonStyle] = useState(() =>
    document.documentElement.dataset.style || "comic",
  );
  const artwork = cartoonStyles.find(({ value }) => value === cartoonStyle).artwork;

  function changeCartoonStyle(event) {
    const nextStyle = event.target.value;
    setCartoonStyle(nextStyle);

    if (nextStyle === "comic") {
      delete document.documentElement.dataset.style;
    } else {
      document.documentElement.dataset.style = nextStyle;
    }

    try {
      localStorage.setItem("portfolio-style", nextStyle);
    } catch {
      // The current page still uses the selected style.
    }
  }

  return (
    <section id="top" className="portfolio-hero px-5 pb-10 pt-26 sm:px-8 sm:pb-16 lg:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-10">
        <div className="min-w-0">
          <p className="comic-bubble mb-6 flex w-fit items-center gap-2 rounded-xl bg-raised px-3 py-1.5 text-sm text-signal">
            <span className="size-1.5 rounded-full bg-action-fill" aria-hidden="true" />
            Available to start immediately
          </p>
          <h1 className="comic-title font-display text-[clamp(2.65rem,6.3vw,6rem)] font-bold leading-[0.95] tracking-[-0.075em] text-heading">
            Premitha<br className="hidden sm:block" /> Chennupati
          </h1>
          <p className="mt-5 max-w-[32ch] font-display text-xl font-medium leading-snug text-signal sm:text-[1.65rem]">
            Software engineer building web applications and AI-powered products.
          </p>
          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-body-copy">
            Around two years at Peoplebox.ai building production interfaces with React and TypeScript. Across the stack, I build with Python, FastAPI, Node.js, and SQL.
          </p>
          <p className="mt-3 max-w-[54ch] text-sm leading-6 text-body-copy">
            At Peoplebox.ai, I helped take an eNPS survey platform from technical design to production in{" "}
            <a href="#experience" className="font-semibold text-signal underline underline-offset-4">three weeks</a>.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#work" className="portfolio-action comic-control justify-center rounded-lg bg-action-fill px-4 font-bold text-action-ink hover:bg-action-hover">
              View projects <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a href={RESUME_HREF} download={RESUME_FILENAME} className="portfolio-action comic-control justify-center rounded-lg border border-line-strong bg-layer px-4 font-semibold text-heading hover:bg-explorer-wash">
              <Download size={16} aria-hidden="true" /> Download resume
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line pt-3 text-sm text-body-copy">
            <span>Bengaluru, India</span>
            <a href={profiles.github} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-1.5 hover:text-signal">GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
            <a href={profiles.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-1.5 hover:text-signal">LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="min-w-0">
          <fieldset className="mb-2 flex min-w-0 justify-center">
            <legend className="mx-auto mb-1 px-2 text-center text-sm font-semibold text-heading">Cartoon style</legend>
            <div className="comic-control grid grid-cols-2 gap-1 rounded-lg bg-panel p-1 sm:flex sm:flex-wrap sm:justify-center">
              {cartoonStyles.map(({ value, label }) => (
                <label key={value} className="relative cursor-pointer">
                  <input
                    type="radio"
                    name="portfolio-style"
                    value={value}
                    checked={cartoonStyle === value}
                    onChange={changeCartoonStyle}
                    className="peer sr-only"
                  />
                  <span className="flex min-h-9 items-center justify-center rounded-md px-3 text-sm font-semibold text-heading hover:bg-hover-surface peer-checked:bg-action-fill peer-checked:text-action-ink peer-checked:hover:bg-action-fill peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal">
                    {label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="relative mx-auto -mb-3 flex w-fit items-center justify-center">
            <Sparkles size={25} className="absolute top-8 left-1 text-signal sm:left-0" aria-hidden="true" />
            <img
              src={artwork}
              alt=""
              width="660"
              height="440"
              decoding="async"
              className="h-auto w-44 sm:w-56"
            />
            <Sparkles size={19} className="absolute right-0 bottom-7 text-signal" aria-hidden="true" />
          </div>
          <WorkExplorer />
        </div>
      </div>
    </section>
  );
}

export default Hero;
