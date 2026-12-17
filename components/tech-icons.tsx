import type { SimpleIcon } from "simple-icons";
import {
  siComposer,
  siCss,
  siDocker,
  siElasticsearch,
  siGit,
  siGithub,
  siGithubactions,
  siHibernate,
  siHtml5,
  siIntellijidea,
  siJavascript,
  siJunit5,
  siLaravel,
  siMariadb,
  siMysql,
  siNpm,
  siOpenjdk,
  siPhp,
  siPostman,
  siReact,
  siRedis,
  siSonarqubeserver,
  siSpring,
  siSpringboot,
  siStripe,
  siTailwindcss,
  siVite,
  siVuedotjs,
} from "simple-icons";

const brands: Record<string, SimpleIcon> = {
  PHP: siPhp,
  "Laravel 12": siLaravel,
  "Laravel Sanctum": siLaravel,
  Java: siOpenjdk,
  Spring: siSpring,
  "Spring Boot": siSpringboot,
  Hibernate: siHibernate,
  "Vue.js": siVuedotjs,
  "React Native": siReact,
  JavaScript: siJavascript,
  HTML5: siHtml5,
  CSS3: siCss,
  "Tailwind CSS": siTailwindcss,
  Vite: siVite,
  MySQL: siMysql,
  MariaDB: siMariadb,
  Redis: siRedis,
  Elasticsearch: siElasticsearch,
  Docker: siDocker,
  "GitHub Actions": siGithubactions,
  SonarQube: siSonarqubeserver,
  "IntelliJ IDEA": siIntellijidea,
  Git: siGit,
  GitHub: siGithub,
  Postman: siPostman,
  Composer: siComposer,
  npm: siNpm,
  JUnit: siJunit5,
  Stripe: siStripe,
};

function Concept({ name }: { name: string }) {
  const pen = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (name === "Microservices") {
    return (
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] shrink-0" aria-hidden="true">
        <circle cx="6" cy="8" r="2.2" {...pen} />
        <circle cx="18" cy="7" r="2.2" {...pen} />
        <circle cx="12" cy="17" r="2.2" {...pen} />
        <path d="M8 9.2 10.4 15.2M16 8.8 13.6 15.2M8.1 7.2h7.6" {...pen} />
      </svg>
    );
  }

  if (name === "REST APIs") {
    return (
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] shrink-0" aria-hidden="true">
        <path d="M8 7 4 12l4 5M16 7l4 5-4 5M13 6l-2 12" {...pen} />
      </svg>
    );
  }

  if (name === "Webhooks") {
    return (
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] shrink-0" aria-hidden="true">
        <path d="M14 6a4 4 0 0 1 0 8H9" {...pen} />
        <path d="M9 14a4 4 0 0 1 0-8" {...pen} />
        <path d="M8 18h8" {...pen} />
      </svg>
    );
  }

  if (name === "OAuth 2.0") {
    return (
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] shrink-0" aria-hidden="true">
        <circle cx="9" cy="14" r="3.2" {...pen} />
        <path d="M12 14h8l-2 2M18 14l2-2" {...pen} />
      </svg>
    );
  }

  if (name === "Single Sign-On") {
    return (
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] shrink-0" aria-hidden="true">
        <circle cx="9" cy="9" r="2.4" {...pen} />
        <path d="M5.2 17.5c.6-2 2-3 3.8-3s3.2 1 3.8 3" {...pen} />
        <path d="M16 11.5h4M18 9.5v4" {...pen} />
      </svg>
    );
  }

  if (name === "AWS ECS" || name === "AWS ECR" || name === "AWS S3" || name === "AWS SSM" || name === "Amazon S3") {
    const color = "#FF9900";
    return (
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] shrink-0" aria-hidden="true" style={{ color }}>
        {name === "AWS ECR" ? (
          <path d="M5 8h10v8H5zM15 11h4l-2 3" {...pen} />
        ) : name === "AWS S3" || name === "Amazon S3" ? (
          <>
            <path d="M6 9h12l-1.2 9H7.2L6 9z" {...pen} />
            <path d="M9 9V7.5a3 3 0 0 1 6 0V9" {...pen} />
          </>
        ) : name === "AWS SSM" ? (
          <>
            <path d="M5 8h14M5 12h14M5 16h14" {...pen} />
            <circle cx="9" cy="8" r="1.5" fill="currentColor" />
            <circle cx="15" cy="12" r="1.5" fill="currentColor" />
            <circle cx="11" cy="16" r="1.5" fill="currentColor" />
          </>
        ) : (
          <>
            <rect x="4" y="8" width="6" height="5" rx="1" {...pen} />
            <rect x="14" y="8" width="6" height="5" rx="1" {...pen} />
            <rect x="9" y="14" width="6" height="5" rx="1" {...pen} />
          </>
        )}
      </svg>
    );
  }

  if (name === "Inno Setup") {
    return (
      <svg viewBox="0 0 256 256" className="h-[22px] w-[22px] shrink-0" aria-hidden="true">
        <defs>
          <clipPath id="inno-setup-ball">
            <circle cx="134" cy="128" r="104" />
          </clipPath>
        </defs>
        <g clipPath="url(#inno-setup-ball)">
          <rect x="30" y="24" width="208" height="208" fill="#0068c9" />
          <circle cx="117" cy="111" r="104" fill="#4fb8ee" />
          <circle cx="99" cy="85" r="22" fill="#e3f4fd" />
        </g>
        <circle cx="134" cy="128" r="104" fill="none" stroke="#002437" strokeWidth="8" />
        <path fill="#002437" d="M73.4 96.9C80.5 90.9 88.7 85.7 97 81.3C90.9 87.5 84.5 94.5 79.3 102.2L78.6 103.3L72.4 97.8Z" />
        <path
          fill="#ffffff"
          stroke="#002437"
          strokeWidth="8"
          d="M76 100C43 128 16 158.5 16 190C16 212 36 228 66 228C101 228 130 214.6 160 196C180 183.6 196 168 212 153L212 192L240 164L240 105L191 105L161 135L198 135C178 155 125 189.5 83 189.5C62 189.5 46 176 46 165C46 144 66 115 76 100Z"
        />
      </svg>
    );
  }

  if (name === "Visual Studio") {
    return (
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] shrink-0" aria-hidden="true">
        <path fill="#5C2D91" d="M3 7.2 10.2 3l2.6 1.8v14.4L10.2 21 3 16.8V7.2zm11.4.6L21 12l-6.6 4.2V7.8z" />
      </svg>
    );
  }

  if (name === "VS Code") {
    return (
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] shrink-0" aria-hidden="true">
        <path fill="#007ACC" d="M17.2 2.4 8.4 8.6 4.6 6.2 2.4 7.6v8.8l2.2 1.4 3.8-2.4 8.8 6.2 4.2-2V4.4l-4.2-2z" />
        <path fill="#1F9CF0" d="M17.2 6.2v11.6L11 13.6V10.4l6.2-4.2z" />
      </svg>
    );
  }

  if (name === "PayFast") {
    return (
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] shrink-0 text-[#E85D04]" aria-hidden="true">
        <rect x="3.5" y="6" width="17" height="12" rx="2" {...pen} />
        <path d="M3.5 10h17" {...pen} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] shrink-0 text-[#0B6E4F]" aria-hidden="true">
      <path d="M12 20s6-5.2 6-9a6 6 0 1 0-12 0c0 3.8 6 9 6 9z" {...pen} />
      <circle cx="12" cy="11" r="1.6" {...pen} />
    </svg>
  );
}

function readsAsInk(hex: string) {
  const red = Number.parseInt(hex.slice(0, 2), 16);
  const green = Number.parseInt(hex.slice(2, 4), 16);
  const blue = Number.parseInt(hex.slice(4, 6), 16);
  return (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255 < 0.28;
}

export function TechMark({ name }: { name: string }) {
  const brand = brands[name];
  const ink = brand ? readsAsInk(brand.hex) : false;

  return (
    <span className="tech-mark grid h-9 w-9 shrink-0 place-items-center rounded-lg">
      {brand ? (
        <svg
          viewBox="0 0 24 24"
          className={`tech-logo h-[22px] w-[22px] shrink-0 ${ink ? "is-ink" : ""}`}
          style={{ ["--brand" as string]: `#${brand.hex}` }}
          aria-hidden="true"
        >
          <path d={brand.path} />
        </svg>
      ) : (
        <Concept name={name} />
      )}
    </span>
  );
}
