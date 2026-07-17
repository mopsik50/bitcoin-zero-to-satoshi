import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";

const root = process.cwd();
const ignoredDirectories = new Set([".git", "node_modules", "dist", "coverage"]);
const ignoredFiles = new Set(["package-lock.json"]);
const textExtensions = new Set([".html", ".css", ".js", ".mjs", ".json", ".md", ".txt", ".yml", ".yaml", ".example", ""]);

const rules = [
  { name: "email address", pattern: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i },
  { name: "Israeli ID-like number", pattern: /(^|\D)\d{9}(\D|$)/ },
  { name: "private key", pattern: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  { name: "credential assignment", pattern: /\b(?:api[_-]?key|secret|token|password|private[_-]?key)\s*[:=]\s*["']?[^\s"']{8,}/i },
  { name: "seed phrase wording", pattern: /\b(?:seed phrase|recovery phrase|mnemonic)\b\s*[:=]\s*\S+/i }
];

const allowlistedFiles = new Set([".env.example", "SECURITY.md", "docs/PRIVACY.md", "scripts/scan-sensitive.mjs"]);
const findings = [];

function walk(directory) {
  for (const entry of readdirSync(directory)) {
    if (ignoredDirectories.has(entry)) continue;
    const fullPath = join(directory, entry);
    const relativePath = relative(root, fullPath).replaceAll("\\", "/");
    const info = statSync(fullPath);
    if (info.isDirectory()) {
      walk(fullPath);
      continue;
    }
    if (ignoredFiles.has(entry) || allowlistedFiles.has(relativePath)) continue;
    if (!textExtensions.has(extname(entry))) continue;

    const lines = readFileSync(fullPath, "utf8").split(/\r?\n/);
    lines.forEach((line, index) => {
      for (const rule of rules) {
        if (rule.pattern.test(line)) findings.push(`${relativePath}:${index + 1} — ${rule.name}`);
      }
    });
  }
}

walk(root);

if (findings.length) {
  console.error("Sensitive-data scan failed:");
  findings.forEach((finding) => console.error(`- ${finding}`));
  process.exit(1);
}

console.log("Sensitive-data scan passed.");
