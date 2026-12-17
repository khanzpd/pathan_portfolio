import { education } from "@/data/portfolio";
import { Reveal } from "./ui";

export function Education() {
  return (
    <section className="border-t border-line px-5 py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="mx-auto grid max-w-[1400px] gap-6 md:grid-cols-[180px_1fr_auto] md:items-end">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-gold">Education</p>
          <div>
            <h2 className="font-display text-3xl tracking-tight md:text-4xl">{education.degree}</h2>
            <p className="mt-2 text-muted">{education.school}</p>
          </div>
          <p className="font-serif text-4xl italic text-gold md:text-5xl">{education.year}</p>
        </div>
      </Reveal>
    </section>
  );
}
