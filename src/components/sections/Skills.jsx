const groups = [
  { title: "Frontend", skills: "React, JavaScript (ES6+), TypeScript, Redux Toolkit, React Router, HTML5, CSS3, SCSS, Tailwind CSS" },
  { title: "Backend & APIs", skills: "Python, FastAPI, Node.js, Ruby on Rails, REST APIs" },
  { title: "Databases", skills: "PostgreSQL, MySQL, SQL" },
  { title: "AI Applications", skills: "OpenAI API, LLM integration, prompt engineering, retrieval-augmented generation (RAG), AG-UI streaming" },
  { title: "Testing & Tools", skills: "Playwright, Vitest, unit and end-to-end testing, Git, GitHub, GitHub Actions, Docker, AWS, Azure, CI/CD, Linux, Chrome DevTools, Figma, Prettier" },
];

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="px-5 py-9 sm:px-8 lg:py-12">
      <div className="mx-auto max-w-6xl">
        <h2 id="skills-heading" className="mb-5 font-serif text-4xl tracking-[-0.04em] text-[#292923] sm:text-5xl">Technical skills</h2>
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map(({ title, skills }) => (
            <div key={title} className="rounded-xl border border-[#ded9ce] bg-[#fbf9f5] p-4 sm:p-5">
              <dt className="text-lg font-semibold leading-6 text-[#292923]">{title}</dt>
              <dd className="mt-2 text-base leading-relaxed text-[#524d45]">{skills}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Skills;
