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
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2.5fr)] md:gap-9">
          <div>
            <h3 className="font-serif text-3xl text-[#292923]">Peoplebox.ai</h3>
            <p className="mt-2 text-base leading-6 text-[#59564d]">Bengaluru, India</p>
          </div>
          <ol className="ml-1.5 border-l border-[#d4c9bc] pl-5 sm:pl-7">
            {roles.map(({ title, dates, contributions }) => (
              <li key={title} className="relative pb-8 last:pb-0 sm:pb-10">
                <span className="absolute -left-[1.625rem] top-2.5 size-2.5 rounded-full bg-[#984c34] ring-4 ring-[#f7f5ef] sm:-left-[2.125rem]" aria-hidden="true" />
                <article>
                  <h4 className="text-xl font-semibold leading-tight text-[#292923] sm:text-2xl">{title}</h4>
                  <p className="mt-2 text-sm font-medium leading-6 text-[#87442f] sm:text-base">{dates}</p>
                  <ul className="mt-3 ml-5 list-disc space-y-2 text-base leading-relaxed text-[#524d45] marker:text-[#984c34]">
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
