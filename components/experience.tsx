"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/portfolio";
import { EASE, Reveal, SectionHeading, useReducedMotionSafe } from "./ui";

function CompanyMark({ src, name }: { src: string; name: string }) {
  const reduced = useReducedMotionSafe();

  return (
    <motion.div
      className="group flex h-48 w-full items-center justify-center rounded-[1.75rem] border border-line bg-white px-8 shadow-[0_20px_44px_-30px_rgba(23,23,23,0.55)] transition-[border-color,box-shadow] duration-300 hover:border-gold/70 hover:shadow-[0_24px_48px_-28px_rgba(215,181,122,0.55)] md:h-56 lg:h-64"
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      whileHover={reduced ? undefined : { y: -6 }}
      transition={{ duration: 0.65, ease: EASE }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={`${name} logo`}
        className="h-auto w-auto max-h-32 max-w-full object-contain transition duration-500 ease-out group-hover:scale-[1.04] md:max-h-36 lg:max-h-40"
      />
    </motion.div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-line px-5 pb-20 pt-12 md:px-10 md:pb-28 md:pt-14">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="Teams, systems,"
          accent="and the release."
        />

        <div>
          {experience.map((role) => (
            <Reveal key={`${role.company}-${role.period}`}>
              <article className="grid items-center gap-8 border-b border-line py-12 md:py-16 lg:grid-cols-[minmax(260px,380px)_minmax(0,1fr)] lg:gap-16">
                <CompanyMark src={role.logo} name={role.company} />
                <div>
                  <p className="font-mono text-[12px] tracking-[0.16em] text-gold">{role.period}</p>
                  <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] md:text-5xl">
                    {role.company}
                  </h3>
                  <p className="mt-3 font-serif text-xl italic text-gold md:text-2xl">{role.title}</p>
                  <p className="mt-5 max-w-2xl leading-relaxed text-muted">{role.summary}</p>
                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {role.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink/85">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
