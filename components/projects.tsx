"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { projects } from "@/data/portfolio";
import { Photo } from "./photo";
import { EASE, SectionHeading, useReducedMotionSafe } from "./ui";

export function Projects() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotionSafe();

  return (
    <section id="projects" className="scroll-mt-24 px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          index="03"
          eyebrow="Selected projects"
          title="Platforms that"
          accent="reached production."
        />

        <div className="border-t border-line">
          {projects.map((project, index) => {
            const open = active === index;
            return (
              <article key={project.slug} className="border-b border-line">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-6 py-7 text-left md:py-9"
                  aria-expanded={open}
                  aria-controls={`project-${project.slug}`}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                >
                  <span className="flex min-w-0 items-baseline gap-4 md:gap-8">
                    <span className="font-mono text-xs text-gold">{project.index}</span>
                    <span
                      className={`truncate font-display text-3xl font-semibold tracking-[-0.04em] transition-colors md:text-5xl ${
                        open ? "text-ink" : "text-muted"
                      }`}
                    >
                      {project.name}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-4 md:gap-6">
                    <span className="hidden max-w-[14rem] text-right text-sm text-muted lg:block">
                      {project.title}
                    </span>
                    <span
                      className={`font-mono text-2xl leading-none text-gold transition-transform duration-500 ${
                        open ? "rotate-45" : ""
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.div
                      id={`project-${project.slug}`}
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-8 pb-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
                        <div className="group relative overflow-hidden rounded-[1.5rem] border border-line bg-bg-2 shadow-[0_28px_50px_-36px_rgba(23,23,23,0.55)]">
                          <div className="flex items-center gap-2 border-b border-line bg-bg/70 px-4 py-3">
                            <span className="h-2.5 w-2.5 rounded-full bg-signal/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-gold/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
                            <span className="ml-3 truncate font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                              {project.name}
                            </span>
                          </div>
                          <div className="relative aspect-[16/10] overflow-hidden">
                            <motion.div
                              className="absolute inset-0"
                              initial={reduced ? false : { scale: 1.04 }}
                              animate={{ scale: 1 }}
                              transition={{ duration: reduced ? 0 : 0.7, ease: EASE }}
                            >
                              <Photo
                                src={project.image}
                                fallback={project.fallback}
                                alt={`${project.name} product view`}
                                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                              />
                            </motion.div>
                          </div>
                        </div>
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                            {project.context}
                          </p>
                          <p className="mt-4 text-lg leading-relaxed text-muted">{project.summary}</p>
                          <ul className="mt-6 space-y-2.5">
                            {project.highlights.map((item) => (
                              <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink/85">
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          <ul className="mt-7 flex flex-wrap gap-2">
                            {project.stack.map((item) => (
                              <li
                                key={item}
                                className="border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
