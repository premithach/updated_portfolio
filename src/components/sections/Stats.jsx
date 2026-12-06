const achievements = [
  { value: "3 weeks", label: "From technical design to production for the eNPS platform" },
  { value: "20+", label: "Reusable React components built" },
  { value: "30+", label: "REST APIs integrated across product modules" },
  { value: "Playwright", label: "Automated QA workflows" },
];

function Stats() {
  return (
    <section id="achievements" aria-labelledby="achievements-heading" className="rounded-2xl border border-line bg-panel p-5 sm:p-7">
      <div className="min-w-0">
        <h2 id="achievements-heading" className="mb-5 font-display text-3xl font-semibold tracking-[-0.04em] text-heading sm:text-4xl">Engineering achievements</h2>
        <ul className="grid gap-3 min-[450px]:grid-cols-2">
          {achievements.map(({ value, label }) => (
            <li key={value} className="@container min-w-0 rounded-xl border border-line bg-raised p-4">
              <p className={`wrap-anywhere font-display font-semibold leading-tight tracking-tight text-signal ${value === "Playwright" ? "text-[clamp(1rem,13cqi,1.75rem)]" : "text-[clamp(1.25rem,17cqi,2.3rem)]"}`}>{value}</p>
              <p className="mt-3 text-sm leading-relaxed text-body-copy">{label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Stats;
