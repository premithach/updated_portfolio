function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="px-5 py-9 sm:px-8 lg:py-12">
      <div className="mx-auto grid max-w-6xl gap-4 border-t border-[#ded9ce] pt-8 md:grid-cols-[1fr_2fr]">
        <h2 id="about-heading" className="font-serif text-4xl tracking-[-0.04em] text-[#292923]">About</h2>
        <p className="max-w-2xl text-base leading-7 text-[#59564d]">
          Over the past two years, I’ve worked at Peoplebox.ai on React interfaces for Goals, Reviews, and Surveys. Integrating APIs and working on NOVA AI gave me experience with the data and services behind those interfaces. In my own projects, I build across the stack to make complex workflows easier to use, from QueueLess’s customer and business workflows to an AI test automation platform that turns software requirements into test cases for review.
        </p>
      </div>
    </section>
  );
}

export default About;
