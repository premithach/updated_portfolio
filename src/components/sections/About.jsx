function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="rounded-2xl border border-[#354438] bg-[#141d16] p-5 sm:p-7">
      <div className="grid min-w-0 gap-5">
        <h2 id="about-heading" className="font-display text-3xl font-semibold tracking-[-0.04em] text-[#edf1e8] sm:text-4xl">About</h2>
        <div className="max-w-[65ch] space-y-4 text-base leading-relaxed text-[#bdc8bd]">
          <p>At Peoplebox.ai, I’ve spent around two years building React interfaces for Goals, Reviews, and Surveys. My work includes REST API integrations and streaming responses for the NOVA AI assistant with AG-UI.</p>
          <p>My projects extend that work across the stack. QueueLess connects customer and business workflows, and I’m building an AI test automation platform to help QA teams turn requirements into test cases for review.</p>
        </div>
      </div>
    </section>
  );
}

export default About;
