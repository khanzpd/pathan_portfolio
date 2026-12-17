"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { skillGroups, strengths } from "@/data/portfolio";
import { SectionHeading, useReducedMotionSafe } from "./ui";
import { TechMark } from "./tech-icons";

const notes: Record<string, string> = {
  PHP: "Language",
  "Laravel 12": "PHP framework",
  "Laravel Sanctum": "API auth",
  Java: "Language",
  Spring: "Framework",
  "Spring Boot": "Services",
  Hibernate: "ORM",
  Microservices: "Architecture",
  "REST APIs": "Interfaces",
  "Vue.js": "Interface",
  "React Native": "Mobile",
  JavaScript: "Language",
  HTML5: "Markup",
  CSS3: "Styling",
  "Tailwind CSS": "Utility CSS",
  Vite: "Build tool",
  MySQL: "Database",
  MariaDB: "Database",
  Redis: "Cache",
  Elasticsearch: "Search",
  "AWS ECS": "Containers",
  "AWS ECR": "Images",
  "AWS S3": "Storage",
  "AWS SSM": "Config",
  Docker: "Containers",
  "GitHub Actions": "CI/CD",
  SonarQube: "Quality",
  "Visual Studio": "IDE",
  "VS Code": "Editor",
  "IntelliJ IDEA": "IDE",
  Git: "Version control",
  GitHub: "Repositories",
  Postman: "API client",
  Composer: "PHP packages",
  npm: "Packages",
  "Inno Setup": "Installers",
  JUnit: "Tests",
  Stripe: "Payments",
  PayFast: "Payments",
  Webhooks: "Events",
  "OAuth 2.0": "Auth",
  "Single Sign-On": "Access",
  MaxMind: "IP data",
  "Amazon S3": "Storage",
};

const cards: Record<string, { line: string; tags: string[]; wash: string }> = {
  Backend: {
    line: "Services, APIs, and the systems behind the product.",
    tags: ["Laravel & Java", "REST APIs"],
    wash: "#d7b57a",
  },
  Frontend: {
    line: "Interfaces for the web and for mobile.",
    tags: ["Vue.js", "React Native"],
    wash: "#9eb7c9",
  },
  Database: {
    line: "Data, cache, and search.",
    tags: ["MySQL", "Redis"],
    wash: "#c4a484",
  },
  "Cloud & DevOps": {
    line: "Build, ship, and run what reaches production.",
    tags: ["AWS", "Docker"],
    wash: "#b7c4b0",
  },
  Tools: {
    line: "The bench used to build and review the work.",
    tags: ["Git", "IDEs"],
    wash: "#c9b8d4",
  },
  Integrations: {
    line: "Payments, access, and outside services.",
    tags: ["Payments", "OAuth"],
    wash: "#e0b7a8",
  },
};

function GroupIcon({ label }: { label: string }) {
  const common = "h-5 w-5";
  if (label === "Frontend") {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M8 8 4 12l4 4M16 8l4 4-4 4M13 6l-2 12" />
      </svg>
    );
  }
  if (label === "Database") {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <ellipse cx="12" cy="7" rx="7" ry="3" />
        <path d="M5 7v10c0 1.7 3.1 3 7 3s7-1.3 7-3V7" />
      </svg>
    );
  }
  if (label === "Cloud & DevOps") {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M7 17h10a4 4 0 0 0 .4-8 6 6 0 0 0-11.5 1.5A3.5 3.5 0 0 0 7 17z" />
      </svg>
    );
  }
  if (label === "Tools") {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M14 6a4 4 0 0 0-5.7 5.1L4 15.4 6.6 18l4.3-4.3A4 4 0 0 0 16 8.3L14 10l-2-2 2-2z" />
      </svg>
    );
  }
  if (label === "Integrations") {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M8 12h8M10 8H7a4 4 0 0 0 0 8h3M14 8h3a4 4 0 0 1 0 8h-3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M12 3v6M8 5l4 4 4-4M6 13h12v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6z" />
    </svg>
  );
}

function shuffleFew<T>(list: readonly T[]) {
  const next = [...list];
  const moves = Math.min(5, next.length);
  for (let step = 0; step < moves; step += 1) {
    const from = Math.floor(Math.random() * next.length);
    const to = Math.floor(Math.random() * next.length);
    [next[from], next[to]] = [next[to], next[from]];
  }
  return next;
}

function Strengths() {
  const reduced = useReducedMotionSafe();
  const [items, setItems] = useState(() => [...strengths]);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setItems((current) => shuffleFew(current));
    }, 2400);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {items.map((item) => (
        <motion.li
          key={item}
          layout
          transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.7 }}
          className="rounded-full border border-line bg-bg px-3.5 py-2 text-sm text-ink/80"
        >
          {item}
        </motion.li>
      ))}
    </ul>
  );
}

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-line px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading index="04" eyebrow="Capabilities" title="What I use to" accent="ship the work." />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => {
            const card = cards[group.label];
            return (
              <article
                key={group.label}
                tabIndex={0}
                className="skill-card flex flex-col rounded-[1.7rem] border border-line p-5 outline-none md:p-6"
                style={{ ["--wash" as string]: card.wash, animationDelay: `${index * 0.06}s` }}
              >
                <div className="flex items-start justify-between">
                  <span className="skill-badge grid h-11 w-11 place-items-center rounded-2xl">
                    <GroupIcon label={group.label} />
                  </span>
                  <span className="font-mono text-sm tracking-[0.14em] text-muted">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.04em]">{group.label}</h3>
                <p className="mt-1 text-sm text-muted">{card.line}</p>
                <ul className="mt-5 space-y-2">
                  {group.items.map((item) => (
                    <li key={item} tabIndex={0} className="skill-row flex items-center gap-3 rounded-xl border border-line px-3 outline-none">
                      <TechMark name={item} />
                      <span className="min-w-0">
                        <span className="skill-name block truncate text-sm font-medium leading-tight text-ink/90">
                          {item}
                        </span>
                        <span className="mt-0.5 block truncate text-[11px] leading-tight text-muted">{notes[item]}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="skill-tag rounded-full border border-line px-3 py-1 text-[11px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-16 border-t border-line pt-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">Strengths</p>
          <Strengths />
        </div>
      </div>
    </section>
  );
}
