import { Braces, Database, FlaskConical, Layers3, Sparkles } from "lucide-react";

const groups = [
  { title: "Frontend", icon: Layers3, skills: ["React", "JavaScript (ES6+)", "TypeScript", "Redux Toolkit", "React Router", "HTML5", "CSS3", "SCSS", "Tailwind CSS"] },
  { title: "Backend & APIs", icon: Braces, skills: ["Python", "FastAPI", "Node.js", "Ruby on Rails", "REST APIs"] },
  { title: "Databases", icon: Database, skills: ["PostgreSQL", "MySQL", "SQL"] },
  { title: "AI Applications", icon: Sparkles, skills: ["OpenAI API", "LLM integration", "Prompt engineering", "Retrieval-augmented generation (RAG)", "AG-UI streaming"] },
  { title: "Testing & Tools", icon: FlaskConical, skills: ["Playwright", "Vitest", "Unit testing", "End-to-end testing", "Git", "GitHub", "GitHub Actions", "Docker", "AWS", "Azure", "CI/CD", "Linux", "Chrome DevTools", "Figma", "Prettier"] },
];

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="min-w-0 comic-panel bg-panel p-5 sm:p-7">
      <h2 id="skills-heading" className="comic-heading font-display text-3xl font-semibold tracking-[-0.04em] text-heading sm:text-4xl">Technical skills</h2>
      <dl className="@container mt-3 divide-y divide-line">
        {groups.map(({ title, icon: Icon, skills }) => (
          <div key={title} className="grid min-w-0 gap-2.5 py-3.5 last:pb-0 @[31rem]:grid-cols-[9rem_minmax(0,1fr)] @[31rem]:gap-4">
            <dt className="flex items-start gap-2 text-sm leading-6 font-semibold text-heading">
              <Icon size={16} className="mt-1 shrink-0 text-signal" aria-hidden="true" />
              {title}
            </dt>
            <dd className="min-w-0">
              <ul className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <li key={skill} className="max-w-full wrap-anywhere rounded-md border border-line-strong bg-layer px-2 py-0.5 text-sm leading-6 text-body-copy">
                    {skill}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default Skills;
