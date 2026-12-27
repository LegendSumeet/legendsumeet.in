import { aboutFaqs } from "@/lib/faq";

export default function FAQ() {
  return (
    <section className="mt-32 max-w-5xl" aria-labelledby="faq-heading">
      <h2
        id="faq-heading"
        className="text-4xl mb-4 font-bold tracking-tight"
      >
        Frequently asked questions
      </h2>
      <p className="dark:text-zinc-400 text-zinc-600 max-w-2xl">
        Direct answers about Sumeet Vishwakarma&apos;s role, location, engineering
        stack, and published projects.
      </p>
      <div className="mt-10 divide-y dark:divide-zinc-800 divide-zinc-200 border-y dark:border-zinc-800 border-zinc-200">
        {aboutFaqs.map((faq) => (
          <article key={faq.question} className="py-6">
            <h3 className="text-xl font-semibold tracking-tight mb-3">
              {faq.question}
            </h3>
            <p className="dark:text-zinc-400 text-zinc-600 leading-relaxed">
              {faq.answer}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}