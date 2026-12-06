const achievements = [
  { value: "3 weeks", label: "From technical design to production for the eNPS platform" },
  { value: "20+", label: "Reusable React components built" },
  { value: "30+", label: "REST APIs integrated across product modules" },
  { value: "Playwright", label: "Automated QA workflows" },
];

function Stats() {
  return (
    <section id="achievements" aria-labelledby="achievements-heading" className="px-5 py-9 sm:px-8 lg:py-12">
      <div className="mx-auto max-w-6xl">
        <h2 id="achievements-heading" className="mb-5 font-serif text-4xl tracking-[-0.04em] text-[#292923] sm:text-5xl">Engineering achievements</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map(({ value, label }) => (
            <li key={value} className="rounded-xl border border-[#ded9ce] bg-[#f1eee6] p-4 sm:p-5">
              <p className="font-serif text-4xl leading-none tracking-tight text-[#984c34]">{value}</p>
              <p className="mt-3 text-base leading-relaxed text-[#59564d]">{label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Stats;
