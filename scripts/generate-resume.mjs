import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import PDFDocument from "pdfkit";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "public", "resume", "Pathan_Resume.pdf");

const profile = {
  name: "Pathan Dastagiri Khan",
  title: "Technical Lead",
  email: "pathankhandz@gmail.com",
  phone: "+91 90143 52209",
  location: "Bengaluru, India",
};

const summary =
  "Technical Lead with 4+ years of experience designing and shipping multi-tenant SaaS platforms — CRM, PRM, HRMS, commerce, and marketing — with Laravel, Vue.js, Java/Spring Boot, and AWS. Led on-site client delivery in South Africa while driving product releases from Bengaluru.";

const experience = [
  {
    company: "Reliance Corporation",
    title: "Team Lead",
    period: "07/2025 — Present",
    points: [
      "Lead cross-functional teams across enterprise multi-tenant SaaS applications",
      "Own architecture, delivery, UAT, and production releases",
      "Drive BRDs, technical design, API docs, and stakeholder alignment",
    ],
  },
  {
    company: "Beroe",
    title: "Java Developer",
    period: "06/2024 — 09/2024",
    points: [
      "Built Spring Boot services for supplier intelligence and authentication",
      "Improved MySQL and Elasticsearch performance for search workloads",
    ],
  },
  {
    company: "Elegant Carve Infotech",
    title: "Software Engineer",
    period: "01/2023 — 06/2024",
    points: [
      "Developed web applications, REST APIs, and database features end to end",
      "Shipped Agile delivery with debugging, testing, and production fixes",
    ],
  },
  {
    company: "Infosys",
    title: "Systems Engineer Trainee",
    period: "03/2022 — 01/2023",
    points: [
      "Worked on Java enterprise applications, Spring Boot APIs, and MySQL schemas",
      "Supported Agile delivery, testing, and production troubleshooting",
    ],
  },
];

const projects = [
  {
    name: "RC Convergio",
    detail: "Multi-tenant CRM / HRMS / commerce SaaS with Laravel 12, Vue.js, Stripe, PayFast, Redis, and AWS.",
  },
  {
    name: "RC Console",
    detail: "CRM and PRM platform for partners, commissions, quotes, and payouts with RBAC/ABAC and PayFast.",
  },
  {
    name: "Beroe Live.ai",
    detail: "Procurement intelligence services with Java, Spring Boot, MySQL, and Elasticsearch.",
  },
  {
    name: "Finestra BPA",
    detail: "Banking product setup portal with dynamic configuration modules and secure REST APIs.",
  },
];

const skills =
  "Laravel 12 · PHP · Vue.js · Java · Spring Boot · MySQL · Redis · Elasticsearch · AWS · Docker · CI/CD · Stripe · PayFast · REST APIs · Multi-tenant SaaS";

const education = {
  degree: "Bachelor of Technology (B.Tech)",
  school: "Jawaharlal Nehru Technological University (JNTU), Anantapur",
  year: "2021",
};

fs.mkdirSync(path.dirname(out), { recursive: true });

const doc = new PDFDocument({
  size: "A4",
  margins: { top: 48, bottom: 48, left: 54, right: 54 },
  info: {
    Title: "Pathan Dastagiri Khan — Resume",
    Author: profile.name,
    Subject: "Professional resume",
  },
});

const stream = fs.createWriteStream(out);
doc.pipe(stream);

const ink = "#171717";
const muted = "#5e584f";
const gold = "#9a7b45";

function rule() {
  doc
    .moveTo(doc.page.margins.left, doc.y)
    .lineTo(doc.page.width - doc.page.margins.right, doc.y)
    .strokeColor("#d7d0c4")
    .lineWidth(1)
    .stroke();
  doc.moveDown(0.8);
}

function heading(label) {
  doc.moveDown(0.4);
  doc.fillColor(gold).font("Helvetica-Bold").fontSize(11).text(label.toUpperCase(), { characterSpacing: 1.2 });
  doc.moveDown(0.25);
  rule();
}

doc.fillColor(ink).font("Helvetica-Bold").fontSize(22).text(profile.name);
doc.moveDown(0.2);
doc.fillColor(gold).font("Helvetica").fontSize(12).text(profile.title);
doc.moveDown(0.35);
doc
  .fillColor(muted)
  .fontSize(10)
  .text(`${profile.email}  ·  ${profile.phone}  ·  ${profile.location}`);
doc.moveDown(0.7);
rule();

heading("Summary");
doc.fillColor(ink).font("Helvetica").fontSize(10).text(summary, { align: "left", lineGap: 2 });

heading("Experience");
for (const role of experience) {
  doc.fillColor(ink).font("Helvetica-Bold").fontSize(11).text(role.company, { continued: true });
  doc
    .font("Helvetica")
    .fillColor(muted)
    .fontSize(10)
    .text(`  —  ${role.period}`, { align: "left" });
  doc.fillColor(gold).font("Helvetica-Oblique").fontSize(10).text(role.title);
  doc.moveDown(0.2);
  doc.fillColor(ink).font("Helvetica").fontSize(10);
  for (const point of role.points) {
    doc.text(`•  ${point}`, { indent: 8, lineGap: 1.5 });
  }
  doc.moveDown(0.45);
}

heading("Selected projects");
for (const project of projects) {
  doc.fillColor(ink).font("Helvetica-Bold").fontSize(10).text(project.name);
  doc.fillColor(muted).font("Helvetica").fontSize(10).text(project.detail, { lineGap: 1.5 });
  doc.moveDown(0.35);
}

heading("Skills");
doc.fillColor(ink).font("Helvetica").fontSize(10).text(skills, { lineGap: 2 });

heading("Education");
doc.fillColor(ink).font("Helvetica-Bold").fontSize(10).text(education.degree);
doc.fillColor(muted).font("Helvetica").fontSize(10).text(`${education.school}  ·  ${education.year}`);

doc.end();

await new Promise((resolve, reject) => {
  stream.on("finish", resolve);
  stream.on("error", reject);
});

console.log(`Wrote ${out}`);
