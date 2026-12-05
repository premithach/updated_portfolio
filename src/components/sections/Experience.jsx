const roles = [
  {
    title: "Software Engineer",
    dates: "Jun 2025 – Present",
    contributions: [
      "Delivered the eNPS survey platform, including survey creation, benchmarking, and AI-generated insights.",
      "Built reusable React components and integrated REST APIs for Goals, Reviews, and Surveys.",
      "Developed NOVA AI goal workflows in React, with live responses and progress streamed through AG-UI.",
      "Automated QA workflows with Playwright.",
    ],
  },
  {
    title: "Software Engineer Intern",
    dates: "Jan 2025 – Jun 2025",
    contributions: [
      "Built responsive product interfaces and fixed frontend issues across application workflows.",
      "Connected interfaces to backend data using Redux Toolkit and React Hooks.",
    ],
  },
];

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="px-5 py-9 sm:px-8 lg:py-12">
      <div className="mx-auto max-w-6xl border-t border-[#ded9ce] pt-8">
        <h2 id="experience-heading" className="mb-6 font-serif text-4xl tracking-[-0.04em] text-[#292923] sm:text-5xl">Experience</h2>
        <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
          <div>
            <h3 className="font-serif text-3xl text-[#292923]">Peoplebox.ai</h3>
            <p className="mt-1 text-sm text-[#69675f]">Bengaluru, India</p>
          </div>
          <ol className="border-l border-[#ded9ce] pl-5 sm:pl-7">
            {roles.map(({ title, dates, contributions }) => (
              <li key={title} className="relative pb-7 last:pb-0">
                <span className="absolute left-[-1.55rem] top-2 size-2 rounded-full bg-[#984c34] sm:left-[-2.05rem]" aria-hidden="true" />
                <article>
                  <h4 className="text-lg font-semibold text-[#292923]">{title}</h4>
                  <p className="mt-1 text-sm text-[#69675f]">{dates}</p>
                  <ul className="mt-3 ml-4 list-disc space-y-1.5 text-sm leading-6 text-[#59564d] marker:text-[#984c34]">
                    {contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Experience;
