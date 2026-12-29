#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

function shotPrompt(plan, shot) {
  const global = plan.global_prompt_parts || {};
  return [
    "Generate a vertical 9:16 ecommerce fashion video shot, duration 3-4 seconds.",
    "",
    "Reference roles:",
    "- Person reference: use only for adult model visual direction, not real identity.",
    "- Product reference: highest priority for garment category, color, material, neckline, strap/sleeve, waistline, hem and pattern.",
    "- Motion reference: use only for framing, camera movement and rhythm.",
    "",
    `Person: ${global.person || "Adult ecommerce fashion model, tasteful expression, natural posture."}`,
    "",
    `Garment: ${global.garment || "Same product throughout the video. Preserve visible garment details."}`,
    "",
    `Scene: ${global.scene || "Clean ecommerce-friendly scene with clear product visibility."}`,
    "",
    `Shot task: ${shot.id}, ${shot.task}.`,
    `Framing: ${shot.framing}.`,
    `Action: Only one natural action: ${shot.action}.`,
    `Camera: ${shot.camera}.`,
    `Consistency priority: ${shot.consistency}.`,
    "",
    `Avoid: ${global.avoid || "No logo, watermark, readable text, subtitle, sexualized pose, childish look, body exaggeration, garment drift, extra fingers or broken hands."}`
  ].join("\n");
}

export async function buildShotPrompts(planPath, outDir) {
  const plan = JSON.parse(await fs.readFile(planPath, "utf8"));
  const target = path.resolve(outDir || "prompts");
  await fs.mkdir(target, { recursive: true });
  const written = [];
  for (const shot of plan.shots || []) {
    if (!shot.id) continue;
    const file = path.join(target, `${shot.id}.txt`);
    await fs.writeFile(file, `${shotPrompt(plan, shot)}\n`, "utf8");
    written.push(file);
  }
  return written;
}

async function main() {
  const [planPath, outDir] = process.argv.slice(2);
  if (!planPath) throw new Error("Usage: build-shot-prompts.mjs ./multishot_plan.json ./prompts");
  const written = await buildShotPrompts(planPath, outDir || "prompts");
  console.log(JSON.stringify({ written }, null, 2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
