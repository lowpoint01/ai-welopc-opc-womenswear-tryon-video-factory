#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const TEXT_EXTENSIONS = new Set([
  ".md", ".txt", ".json", ".yaml", ".yml", ".js", ".mjs", ".ts", ".tsx", ".py", ".csv", ".html", ".css"
]);

const RULES = [
  {
    id: "private-windows-path",
    severity: "error",
    pattern: /[A-Z]:\\(?:Users|weichat|WeChat|Agent|Anaconda|temp|tmp)\\[^\s"'<>]+/i,
    message: "private Windows local path"
  },
  {
    id: "api-secret-assignment",
    severity: "error",
    pattern: /\b(?:api[_-]?key|secret|token|cookie|authorization)\b\s*[:=]\s*['"][A-Za-z0-9._\-+/=]{16,}/i,
    message: "possible secret assignment"
  },
  {
    id: "bearer-token",
    severity: "error",
    pattern: /\bBearer\s+[A-Za-z0-9._\-+/=]{20,}/i,
    message: "possible bearer token"
  },
  {
    id: "seedance-task-id",
    severity: "warning",
    pattern: /\bcgt-\d{14}-[a-z0-9]+\b/i,
    message: "provider task id should be removed from public artifacts"
  },
  {
    id: "otp-like-label",
    severity: "warning",
    pattern: /\bOTP\s*[:=]\s*\d{4,8}\b/i,
    message: "possible one-time password"
  }
];

async function walk(root, files = []) {
  const entries = await fs.readdir(root, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === ".git" || entry.name === ".welopc" || entry.name === "node_modules" || entry.name === "dist") continue;
    const full = path.join(root, entry.name);
    if (entry.isDirectory()) await walk(full, files);
    else if (TEXT_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) files.push(full);
  }
  return files;
}

async function scanFile(file) {
  const text = await fs.readFile(file, "utf8");
  const findings = [];
  const lines = text.split(/\r?\n/);
  for (const [index, line] of lines.entries()) {
    for (const rule of RULES) {
      if (rule.pattern.test(line)) {
        findings.push({
          file,
          line: index + 1,
          rule: rule.id,
          severity: rule.severity,
          message: rule.message
        });
      }
    }
  }
  return findings;
}

export async function audit(root) {
  const resolved = path.resolve(root || ".");
  const stat = await fs.stat(resolved);
  const files = stat.isDirectory() ? await walk(resolved) : [resolved];
  const findings = [];
  for (const file of files) findings.push(...await scanFile(file));
  return {
    root: resolved,
    files_scanned: files.length,
    findings,
    passed: findings.every((item) => item.severity !== "error")
  };
}

async function main() {
  const root = process.argv[2] || ".";
  const result = await audit(root);
  console.log(JSON.stringify(result, null, 2));
  if (!result.passed) process.exitCode = 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
