#!/usr/bin/env node
import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";
import readline from "readline/promises";
import { stdin as input, stdout as output } from "process";

/* ---------------- PATH SETUP ---------------- */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = process.cwd();
const templatePath = path.join(__dirname, "../template");
const configPath = path.join(
  projectRoot,
  "src/data/portfolio.config.js"
);

/* ---------------- HELPERS ---------------- */
const rl = readline.createInterface({ input, output });

const ask = async (q, d) => {
  const a = await rl.question(`${q} (${d}): `);
  return a.trim() || d;
};

const yesNo = async (q, d = true) => {
  const a = await rl.question(`${q} (y/n) [${d ? "y" : "n"}]: `);
  if (!a) return d;
  return a.toLowerCase().startsWith("y");
};

const toArray = (s) =>
  s.split(",").map(v => v.trim()).filter(Boolean);

const safe = (s) =>
  s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, " ");

/* ---------------- MAIN ---------------- */
console.log("\n🚀 Jayaprem Portfolio Generator\n");

(async () => {
  const name = await ask("Your full name", "John Doe");
  const role = await ask("Your role", "Frontend Developer & UI/UX Designer");
  const tagline = await ask(
    "Short tagline about you",
    "Designing premium digital experiences"
  );
  const available = await yesNo("Available for work", true);
  const about = await ask(
    "Short about you",
    "I build clean, modern and high-performing web experiences."
  );
  const experienceYears = await ask("Years of experience", "2+");
  const frontend = toArray(
    await ask("Frontend skills (comma separated)", "HTML, CSS, JS, React")
  );
  const uiux = toArray(
    await ask("UI/UX skills (comma separated)", "UI Design, UX Thinking")
  );
  const tools = toArray(
    await ask("Tools you use (comma separated)", "Figma, GitHub, VS Code")
  );
  const email = await ask("Contact email", "you@email.com");

  rl.close();

  /* COPY TEMPLATE */
  fs.copySync(templatePath, projectRoot, { overwrite: true });

  /* WRITE CONFIG */
  const content = `
export const personal = {
  name: "${safe(name)}",
  role: "${safe(role)}",
  tagline: "${safe(tagline)}",
  available: ${available},
};

export const about = {
  description: "${safe(about)}",
  experience: "${safe(experienceYears)} Years Experience",
  highlights: [
    "Strong problem-solving skills",
    "Focus on clean UI/UX",
    "Passionate about modern web tech"
  ],
};

export const skills = {
  frontend: ${JSON.stringify(frontend)},
  uiux: ${JSON.stringify(uiux)},
  tools: ${JSON.stringify(tools)},
};

export const experience = [
  {
    role: "${safe(role)}",
    type: "Freelance",
    period: "${safe(experienceYears)}",
    points: [
      "Worked on real-world projects",
      "Collaborated with clients",
      "Delivered scalable UI"
    ]
  }
];

export const contact = {
  email: "${safe(email)}",
};

export const projects = [];
`;

  fs.ensureDirSync(path.dirname(configPath));
  fs.writeFileSync(configPath, content, "utf8");

  console.log("\n✅ Portfolio generated successfully!");
  console.log("\nNext steps:");
  console.log("  npm install");
  console.log("  npm run dev\n");
})();