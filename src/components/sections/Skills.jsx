const groups = [
  { title: "Frontend", skills: "React, JavaScript (ES6+), TypeScript, Redux Toolkit, React Router, HTML5, CSS3, SCSS, Tailwind CSS" },
  { title: "Backend & APIs", skills: "Python, FastAPI, Node.js, Ruby on Rails, REST APIs" },
  { title: "Databases", skills: "PostgreSQL, MySQL, SQL" },
  { title: "AI applications", skills: "OpenAI API, LLM integration, prompt engineering, retrieval-augmented generation (RAG), AG-UI streaming" },
  { title: "Testing & tools", skills: "Playwright, Vitest, unit and end-to-end testing, Git, GitHub, GitHub Actions, Docker, AWS, Azure, CI/CD, Linux, Chrome DevTools, Figma, Prettier" },
];

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="px-5 py-9 sm:px-8 lg:py-12">
      <div className="mx-auto max-w-6xl">
        <h2 id="skills-heading" className="mb-5 font-serif text-4xl tracking-[-0.04em] text-[#292923] sm:text-5xl">Technical skills</h2>
        <dl className="divide-y divide-[#ded9ce] border-y border-[#ded9ce]">
          {groups.map(({ title, skills }) => (
            <div key={title} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
              <dt className="text-sm font-semibold leading-6 text-[#292923]">{title}</dt>
              <dd className="text-sm leading-6 text-[#59564d]">{skills}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Skills;
