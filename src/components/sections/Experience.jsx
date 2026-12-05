const contributions = [
  "Delivered an eNPS survey platform in three weeks, covering survey creation, benchmarking, and AI-generated insights.",
  "Built reusable React components and integrated REST APIs across Goals, Reviews, and Surveys.",
  "Developed NOVA AI workflows for creating and validating goals in React, with live agent responses and progress streamed through AG-UI.",
  "Built Playwright end-to-end tests for eNPS survey journeys and automated QA data setup for compensation cycles through Appsmith.",
  "Improved loading and rendering on data-heavy Goals and Surveys pages.",
];

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="px-5 py-9 sm:px-8 lg:py-12">
      <div className="mx-auto max-w-6xl">
        <h2 id="experience-heading" className="mb-5 font-serif text-4xl tracking-[-0.04em] text-[#292923] sm:text-5xl">
          Experience
        </h2>
        <article className="grid gap-6 rounded-3xl border border-[#ded9ce] bg-[#fbf9f5] p-5 sm:p-8 lg:grid-cols-[1fr_1.55fr] lg:gap-10">
          <header>
            <h3 className="font-serif text-3xl tracking-tight text-[#292923]">Peoplebox.ai</h3>
            <p className="mt-1 text-sm text-[#69675f]">Bengaluru, India</p>
            <dl className="mt-4 divide-y divide-[#ded9ce] border-y border-[#ded9ce]">
              <div className="py-3">
                <dt className="text-sm font-semibold text-[#292923]">Software Engineer</dt>
                <dd className="mt-1 text-sm text-[#69675f]">Jun 2025 — Present</dd>
              </div>
              <div className="py-3">
                <dt className="text-sm font-semibold text-[#292923]">Software Engineer Intern</dt>
                <dd className="mt-1 text-sm text-[#69675f]">Jan 2025 — Jun 2025</dd>
              </div>
            </dl>
          </header>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-[#292923]">Selected contributions</h4>
            <ul className="ml-4 list-disc space-y-3 text-sm leading-6 text-[#59564d] marker:text-[#984c34]">
              {contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Experience;
