function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="px-5 py-9 sm:px-8 lg:py-12">
      <div className="mx-auto grid max-w-6xl gap-5 border-t border-[#ded9ce] pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2.5fr)] md:gap-9">
        <h2 id="about-heading" className="font-serif text-4xl tracking-[-0.04em] text-[#292923] sm:text-5xl">About</h2>
        <div className="max-w-[65ch] space-y-4 text-base leading-relaxed text-[#524d45]">
          <p>At Peoplebox.ai, I’ve spent around two years building React interfaces for Goals, Reviews, and Surveys. My work includes REST API integrations and streaming responses for the NOVA AI assistant with AG-UI.</p>
          <p>My projects extend that work across the stack. QueueLess connects customer and business workflows, and I’m building an AI test automation platform to help QA teams turn requirements into test cases for review.</p>
        </div>
      </div>
    </section>
  );
}

export default About;
