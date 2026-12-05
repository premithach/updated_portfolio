const stats = [
  { value: "2", label: "Years of experience" },
  { value: "20+", label: "Reusable React components" },
  { value: "30+", label: "REST APIs integrated" },
  { value: "4", label: "Personal projects" },
];

function Stats() {
  return (
    <section aria-label="Engineering highlights" className="bg-[#eeeae1] px-5 sm:px-8">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-5 py-5 lg:grid-cols-4 lg:py-6">
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col">
            <dt className="order-2 mt-1 text-xs font-medium leading-5 text-[#59564d] sm:text-sm">{label}</dt>
            <dd className="font-serif text-3xl tracking-tight text-[#292923] sm:text-4xl">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default Stats;
