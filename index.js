import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const packageRoot = __dirname;
export const scenePackRoot = path.join(__dirname, "scene-pack");
export const skillRoot = path.join(__dirname, "skill");

export const files = {
  manifest: path.join(scenePackRoot, "package_manifest.json"),
  guide: path.join(scenePackRoot, "opc-womenswear-tryon-video-factory.md"),
  agentEntry: path.join(scenePackRoot, "AGENT_ENTRY.md"),
  skill: path.join(skillRoot, "SKILL.md"),
  costScript: path.join(scenePackRoot, "scripts", "calc-seedance-cost.mjs"),
  auditScript: path.join(scenePackRoot, "scripts", "audit-redaction.mjs"),
  promptBuilderScript: path.join(scenePackRoot, "scripts", "build-shot-prompts.mjs")
};
