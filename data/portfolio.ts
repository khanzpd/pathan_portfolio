/**
 * Drop photographs into /public and refresh.
 * Until those files exist, the designed placeholders are used.
 *
 *   public/images/Profile.png                   portrait, about 4:5, 1200px+
 *   public/images/projects/convergio.jpg        16:10, 1600px+
 *   public/images/projects/console.jpg
 *   public/images/projects/support-desk.jpg
 *   public/images/projects/ecpos.jpg
 *   public/images/projects/beroe.jpg
 *   public/images/projects/finestra.jpg
 *   public/resume/Pathan_Resume.pdf         downloadable resume PDF
 */

export const profile = {
  name: "Pathan Dastagiri Khan",
  first: "Pathan",
  middle: "Dastagiri",
  last: "Khan",
  title: "Technical Lead",
  roles: ["Technical Lead", "Product Lead", "Laravel Full Stack Developer"],
  phoneDisplay: "+91 90143 52209",
  phoneHref: "tel:+919014352209",
  email: "pathankhandz@gmail.com",
  location: "Bengaluru, India",
  company: "Reliance Corporation",
  currentTitle: "Team Lead",
  resume: "/resume/Pathan_Resume.pdf",
  portrait: {
    src: "/images/Profile.png",
    fallback: "/images/portrait.svg",
    alt: "Pathan Dastagiri Khan",
  },
} as const;

export const onsite = {
  place: "South Africa",
  span: "December 2025 — April 2026",
  summary:
    "On-site client engagement in South Africa, collaborating directly with client teams while driving product delivery from Bengaluru through implementation, stakeholder reviews, and release.",
  points: ["On-site delivery", "Client collaboration", "Cross-border delivery"],
} as const;

export const nav = [
  { href: "#about", label: "About", index: "01" },
  { href: "#experience", label: "Experience", index: "02" },
  { href: "#projects", label: "Projects", index: "03" },
  { href: "#skills", label: "Skills", index: "04" },
  { href: "#contact", label: "Contact", index: "05" },
] as const;

export const technologies = [
  "Laravel 12",
  "PHP",
  "Vue.js",
  "MySQL",
  "Redis",
  "AWS",
  "Docker",
  "GitHub Actions",
  "Stripe",
  "PayFast",
  "Spring Boot",
  "Elasticsearch",
  "Sanctum",
  "Tailwind CSS",
] as const;

export const domains = [
  "Multi-tenant SaaS",
  "CRM",
  "PRM",
  "Help Desk",
  "HRMS",
  "Commerce",
  "Marketing",
  "Payments",
  "Authentication",
  "CI/CD",
] as const;

export const about = {
  paragraphs: [
    "Technical Lead with 4+ years of experience in software engineering, technical leadership, and enterprise product development. I specialize in building scalable, multi-tenant SaaS platforms across CRM, PRM, HRMS, POS, and business operations, combining strong technical expertise with product-focused thinking.",
    "With a hands-on engineering background and experience leading product delivery, I bridge the gap between business requirements and technical execution. My expertise spans system architecture, backend engineering, API development, cloud infrastructure, and end-to-end product delivery, with a focus on building reliable, scalable, and business-driven solutions.",
  ],
  facts: [
    { label: "Now", value: "Team Lead, Reliance Corporation" },
    { label: "Earlier", value: "Beroe · Elegant Carve Infotech · Infosys" },
    { label: "Focus", value: "Multi-tenant SaaS platforms" },
    { label: "Delivery", value: "Architecture through production" },
  ],
} as const;

export type Role = {
  company: string;
  logo: string;
  title: string;
  period: string;
  summary: string;
  points: string[];
};

export const experience: Role[] = [
  {
    company: "Reliance Corporation",
    logo: "/images/companies/reliancelogo.webp",
    title: "Team Lead",
    period: "07/2025 — Present",
    summary:
      "Leading the design, development, deployment, and delivery of enterprise multi-tenant SaaS applications, while managing technical teams and collaborating with stakeholders.",
    points: [
      "Lead cross-functional development teams across multiple enterprise applications",
      "Own the software lifecycle from requirements to production deployment",
      "Prepare BRDs, technical design documents, deployment guides, and API documentation",
      "Run architecture discussions and define scalable system designs",
      "Coordinate sprint planning, task allocation, code reviews, and release planning",
      "Work directly with stakeholders, business teams, QA, and management",
      "Mentor developers and hold the line on coding standards",
      "Manage production deployments, UAT, and post-production support",
    ],
  },
  {
    company: "Beroe",
    logo: "/images/companies/bero.jpeg",
    title: "Java Developer",
    period: "06/2024 — 09/2024",
    summary:
      "Built Java and Spring Boot services for supplier intelligence, secure authentication, and search on a procurement platform.",
    points: [
      "Developed backend services using Java and Spring Boot",
      "Implemented multi-factor authentication with MaxMind IP validation",
      "Built secure authentication and authorization mechanisms",
      "Integrated Zigram news services for supplier intelligence",
      "Optimized MySQL queries and Elasticsearch indexing",
      "Wrote JUnit test cases to improve code quality",
      "Collaborated with cross-functional teams on production-ready features",
    ],
  },
  {
    company: "Elegant Carve Infotech Private Limited",
    logo: "/images/companies/elegant-carve.webp",
    title: "Software Engineer",
    period: "01/2023 — 06/2024",
    summary:
      "Built and maintained web applications, backend features, and REST APIs, from database design and SQL through testing, fixes, and Agile delivery.",
    points: [
      "Developed and maintained web applications from business and technical requirements",
      "Designed and implemented backend functionality and RESTful APIs",
      "Worked on database design, SQL queries, data management, and performance",
      "Implemented business logic and features for the functional requirements",
      "Collaborated with frontend developers to integrate APIs end to end",
      "Joined requirement analysis, technical discussions, and development work",
      "Debugged and resolved application issues to keep systems stable",
      "Tested the application, fixed bugs, and shipped feature enhancements",
      "Followed coding standards, version control, and Agile delivery",
    ],
  },
  {
    company: "Infosys",
    logo: "/images/companies/infosys_logo.png",
    title: "Systems Engineer Trainee",
    period: "03/2022 — 01/2023",
    summary:
      "Worked on Java enterprise applications, REST APIs, and production support inside Agile teams.",
    points: [
      "Worked on Java-based enterprise applications",
      "Developed REST APIs using Spring Boot",
      "Designed database schemas using MySQL",
      "Collaborated with senior developers on Agile projects",
      "Participated in debugging, testing, and production support",
    ],
  },
];

export type Project = {
  slug: string;
  index: string;
  name: string;
  title: string;
  summary: string;
  context: string;
  image: string;
  fallback: string;
  stack: string[];
  highlights: string[];
};

export const projects: Project[] = [
  {
    slug: "convergio",
    index: "01",
    name: "RC Convergio",
    title: "Multi-tenant CRM and business platform",
    summary:
      "An enterprise multi-tenant SaaS platform combining CRM, marketing automation, commerce, HRMS, customer service, and analytics in one business system.",
    context: "Reliance Corporation · Team Lead",
    image: "/images/projects/convergio.jpg",
    fallback: "/images/projects/convergio.svg",
    stack: [
      "Laravel 12",
      "PHP 8",
      "Vue.js",
      "Sanctum",
      "Stripe",
      "PayFast",
      "Redis",
      "AWS",
      "Docker",
    ],
    highlights: [
      "RESTful APIs with Laravel 12 and PHP 8.x",
      "Multi-tenant architecture with tenant-level data isolation",
      "Authentication with Laravel Sanctum and JWT-based single sign-on",
      "CRM modules for contacts, companies, deals, products, tasks, and activities",
      "HR modules for employees, leave, recruitment, KPIs, and payslips",
      "Stripe and PayFast for subscriptions and payment links",
      "Webhook processing for payments and asynchronous integrations",
      "Redis caching and Laravel queue workers for background work",
      "Google, Zoom, Outlook, Microsoft Teams, and Facebook Ads integrations",
      "AWS S3 for uploads and document management",
      "Deployment with Docker, ECS, ECR, SSM, and GitHub Actions",
      "SonarQube, automated testing, and secure coding practices",
    ],
  },
  {
    slug: "console",
    index: "02",
    name: "RC Console",
    title: "CRM and partner relationship management",
    summary:
      "Enterprise CRM and PRM platform for sales, finance, partners, and reseller operations — from quotes and commissions through payout settlement.",
    context: "Reliance Corporation · Team Lead",
    image: "/images/projects/console.jpg",
    fallback: "/images/projects/console.svg",
    stack: ["Laravel", "RBAC", "ABAC", "PayFast", "Bitventure", "AWS", "CI/CD"],
    highlights: [
      "Led architecture and development of CRM and PRM modules",
      "RBAC and ABAC authorization with tenant-based access control",
      "REST APIs for CRM, partner management, commissions, and payouts",
      "Quote management with PDF generation and public payment links",
      "PayFast integration with secure webhook validation",
      "Bitventure integrations including AVS, OCS, and SDS",
      "Partner and reseller onboarding workflows",
      "Commission management and payout settlement",
      "Organization hierarchy, invitations, users, and dashboards",
      "AWS deployment, CI/CD, and technical documentation",
    ],
  },
  {
    slug: "support-desk",
    index: "03",
    name: "RC Support Desk",
    title: "Customer support and ticket management",
    summary:
      "A feature-rich customer support platform designed to streamline ticket management, automate email communication, and improve support team productivity through intelligent workflows and centralized analytics.",
    context: "Reliance Corporation · Team Lead",
    image: "/images/projects/support-desk.jpg",
    fallback: "/images/projects/support-desk.svg",
    stack: ["Laravel 10", "Vue.js", "Inertia.js", "MySQL", "Redis", "PHP 8.1", "Tailwind CSS", "Pusher"],
    highlights: [
      "Ticket lifecycle from creation to resolution, with department assignment and priority",
      "Comments, file attachments, SLA monitoring, filtering, and ticket exports",
      "Roles for Admin, Manager, General, and Customer, with department-level visibility",
      "Automated acknowledgment and status emails, each carrying a unique ticket reference",
      "IMAP intake that turns incoming email into support tickets",
      "Dashboard for open, closed, overdue, and unassigned tickets, by department and category",
      "Customer portal for public ticket submission, FAQ, and a knowledge base",
      "Pusher live chat, canned responses, and configurable business hours",
      "Structured closure comments and department-linked contacts for resolution tracking",
    ],
  },
  {
    slug: "ecpos",
    index: "04",
    name: "EcPOS",
    title: "Retail and restaurant POS for Windows",
    summary:
      "A cross-platform point-of-sale system for retail and restaurants. It runs as a native Windows desktop app and also targets Android and iOS, covering billing, orders, kitchen display, cash and shift control, receipt printing, and fingerprint login — backed by a Laravel API and able to work against a local or main server.",
    context: "Reliance Corporation · Team Lead",
    image: "/images/projects/ecpos.jpg",
    fallback: "/images/projects/ecpos.svg",
    stack: [
      "React Native",
      "TypeScript",
      "React Native Windows",
      "Recoil",
      "Laravel API",
      "Pusher",
      "ESC/POS",
      "C# .NET",
    ],
    highlights: [
      "Native Windows desktop app built with React Native and TypeScript, also targeting Android and iOS",
      "Billing with cart, dine-in, pickup, and delivery orders, table management, estimates, discounts, and customers",
      "Kitchen display (KOT) that tracks order status across ready and pending tabs",
      "Day start and day end, shift change, cashier, and petty cash with a cash-up gate before the day can close",
      "ESC/POS thermal receipt printing with a print queue, printer settings, and cash drawer control",
      "Fingerprint login through a C# .NET helper using the DigitalPersona SDK for enrolment and matching",
      "Device licensing and configurable local and main servers, with sync so the app keeps working when the cloud is unreachable",
      "In-app updater that reports database, API, print server, fingerprint server, and build changes",
      "Multi-language and multi-currency support, plus reports with Excel export",
      "Recoil state with a modular API service layer over the Laravel backend",
    ],
  },
  {
    slug: "beroe",
    index: "05",
    name: "Beroe Live.ai",
    title: "Supplier, category, and risk intelligence",
    summary:
      "Procurement platform for supplier, category, and risk management. Backend services covered authentication, supplier news, and search.",
    context: "Beroe · Java Developer",
    image: "/images/projects/beroe.jpg",
    fallback: "/images/projects/beroe.svg",
    stack: ["Java", "Spring Boot", "MySQL", "Elasticsearch", "JUnit", "MaxMind"],
    highlights: [
      "Backend services with Java and Spring Boot",
      "Multi-factor authentication with MaxMind IP validation",
      "Secure authentication and authorization",
      "Zigram news services for supplier intelligence",
      "MySQL query and Elasticsearch indexing improvements",
      "JUnit coverage around production-ready features",
    ],
  },
  {
    slug: "finestra",
    index: "06",
    name: "Finestra BPA",
    title: "Banking product setup portal",
    summary:
      "A banking product setup portal for configuring financial institution products through dynamic configuration modules and automated workflows, with a clear interface for configuration data and QA-driven work.",
    context: "Banking · Product configuration",
    image: "/images/projects/finestra.jpg",
    fallback: "/images/projects/finestra.svg",
    stack: ["REST APIs", "Gradle", "Web UI", "Accelerators"],
    highlights: [
      "Dynamic, QA-driven configuration modules and processed workflows using accelerators",
      "Backend accelerators for configuration workflows and QA-driven UI operations",
      "Secure REST APIs between the frontend and backend",
      "Gradle-based build automation and dependency management",
      "Responsive web UI for financial institution configuration",
      "Faster configuration through optimized data mappings",
      "Security and compliance through code reviews, functional testing, and integration testing",
    ],
  },
];

export const skillGroups = [
  {
    index: "01",
    label: "Backend",
    items: [
      "PHP",
      "Laravel 12",
      "Laravel Sanctum",
      "Java",
      "Spring",
      "Spring Boot",
      "Hibernate",
      "Microservices",
      "REST APIs",
    ],
  },
  {
    index: "02",
    label: "Frontend",
    items: ["Vue.js", "React Native", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Vite"],
  },
  {
    index: "03",
    label: "Database",
    items: ["MySQL", "MariaDB", "Redis", "Elasticsearch"],
  },
  {
    index: "04",
    label: "Cloud & DevOps",
    items: ["AWS ECS", "AWS ECR", "AWS S3", "AWS SSM", "Docker", "GitHub Actions", "SonarQube"],
  },
  {
    index: "05",
    label: "Tools",
    items: [
      "Visual Studio",
      "VS Code",
      "IntelliJ IDEA",
      "Git",
      "GitHub",
      "Postman",
      "Composer",
      "npm",
      "Inno Setup",
      "JUnit",
    ],
  },
  {
    index: "06",
    label: "Integrations",
    items: ["Stripe", "PayFast", "Webhooks", "OAuth 2.0", "Single Sign-On", "MaxMind", "Amazon S3"],
  },
] as const;

export const strengths = [
  "Technical Leadership",
  "Product Development",
  "System Architecture",
  "Multi-Tenant SaaS",
  "REST API Development",
  "Laravel Development",
  "PHP Development",
  "Java",
  "Spring Boot",
  "Microservices",
  "Vue.js",
  "MySQL",
  "Redis",
  "Elasticsearch",
  "AWS Cloud",
  "Docker",
  "CI/CD",
  "Team Management",
  "Solution Design",
  "CRM & PRM Systems",
  "HRMS Platforms",
  "Payment Gateway Integration",
  "Authentication & SSO",
  "Agile Scrum",
  "Code Review",
  "Mentoring",
  "Stakeholder Management",
  "Performance Optimization",
  "Technical Documentation",
] as const;

export const education = {
  school: "Jawaharlal Nehru Technological University (JNTU), Anantapur",
  degree: "Bachelor of Technology (B.Tech)",
  year: "2021",
} as const;
