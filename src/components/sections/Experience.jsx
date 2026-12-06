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
    <section id="experience" aria-labelledby="experience-heading" className="rounded-2xl border border-[#354438] bg-[#141d16] p-5 sm:p-7">
      <div className="min-w-0">
        <h2 id="experience-heading" className="mb-6 font-display text-3xl font-semibold tracking-[-0.04em] text-[#edf1e8] sm:text-4xl">Experience</h2>
        <div className="grid gap-5">
          <div>
            <h3 className="font-display text-xl font-semibold text-[#edf1e8]">Peoplebox.ai</h3>
            <p className="mt-1 text-sm leading-6 text-[#bdc8bd]">Bengaluru, India</p>
          </div>
          <ol className="ml-1.5 border-l border-[#415347] pl-5 sm:pl-7">
            {roles.map(({ title, dates, contributions }) => (
              <li key={title} className="relative pb-8 last:pb-0 sm:pb-10">
                <span className="absolute -left-[1.625rem] top-2.5 size-2.5 rounded-full bg-[#c9f66f] ring-4 ring-[#141d16] sm:-left-[2.125rem]" aria-hidden="true" />
                <article>
                  <h4 className="text-xl font-semibold leading-tight text-[#edf1e8] sm:text-2xl">{title}</h4>
                  <p className="mt-2 text-sm font-medium leading-6 text-[#d5f781] sm:text-base">{dates}</p>
                  <ul className="mt-3 ml-5 list-disc space-y-2 text-base leading-relaxed text-[#bdc8bd] marker:text-[#c9f66f]">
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
