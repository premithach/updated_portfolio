const achievements = [
  { value: "3 weeks", label: "From technical design to production for the eNPS platform" },
  { value: "20+", label: "Reusable React components built" },
  { value: "30+", label: "REST APIs integrated across product modules" },
  { value: "Playwright", label: "Automated QA workflows" },
];

function Stats() {
  return (
    <section id="achievements" aria-labelledby="achievements-heading" className="rounded-2xl border border-[#354438] bg-[#141d16] p-5 sm:p-7">
      <div className="min-w-0">
        <h2 id="achievements-heading" className="mb-5 font-display text-3xl font-semibold tracking-[-0.04em] text-[#edf1e8] sm:text-4xl">Engineering achievements</h2>
        <ul className="grid gap-3 min-[450px]:grid-cols-2">
          {achievements.map(({ value, label }) => (
            <li key={value} className="rounded-xl border border-[#354438] bg-[#1a281b] p-4">
              <p className="font-display text-[clamp(1.65rem,3vw,2.3rem)] font-semibold leading-none tracking-tight text-[#c9f66f]">{value}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#bdc8bd]">{label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Stats;
