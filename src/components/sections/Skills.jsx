const groups = [
  { title: "Frontend", skills: "React, JavaScript (ES6+), TypeScript, Redux Toolkit, React Router, HTML5, CSS3, SCSS, Tailwind CSS" },
  { title: "Backend & APIs", skills: "Python, FastAPI, Node.js, Ruby on Rails, REST APIs" },
  { title: "Databases", skills: "PostgreSQL, MySQL, SQL" },
  { title: "AI Applications", skills: "OpenAI API, LLM integration, prompt engineering, retrieval-augmented generation (RAG), AG-UI streaming" },
  { title: "Testing & Tools", skills: "Playwright, Vitest, unit and end-to-end testing, Git, GitHub, GitHub Actions, Docker, AWS, Azure, CI/CD, Linux, Chrome DevTools, Figma, Prettier" },
];

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="rounded-2xl border border-[#354438] bg-[#141d16] p-5 sm:p-7">
      <div className="min-w-0">
        <h2 id="skills-heading" className="mb-5 font-display text-3xl font-semibold tracking-[-0.04em] text-[#edf1e8] sm:text-4xl">Technical skills</h2>
        <dl className="grid gap-3 sm:grid-cols-2">
          {groups.map(({ title, skills }) => (
            <div key={title} className="rounded-lg border border-[#354438] bg-[#18221b] p-4">
              <dt className="text-lg font-semibold leading-6 text-[#edf1e8]">{title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-[#bdc8bd]">{skills}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Skills;
