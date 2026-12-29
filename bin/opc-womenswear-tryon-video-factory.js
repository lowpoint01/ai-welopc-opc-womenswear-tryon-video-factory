#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { files, scenePackRoot, skillRoot } from "../index.js";

function printHelp() {
  console.log(`WelOPC OPC Womenswear Try-On Video Factory scene pack

Usage:
  opc-womenswear-tryon-video-factory path
  opc-womenswear-tryon-video-factory --json
  opc-womenswear-tryon-video-factory init ./my-womenswear-video-workspace
  opc-womenswear-tryon-video-factory cost --clips 5 --duration 4 --width 720 --height 1280 --fps 24 --price-rmb-per-mtoken 46
  opc-womenswear-tryon-video-factory audit ./my-womenswear-video-workspace
  opc-womenswear-tryon-video-factory build-prompts ./multishot_plan.json ./prompts

Examples:
  npx @ai-welopc/opc-womenswear-tryon-video-factory init ./projects/womenswear-tryon-video-case
  npx @ai-welopc/opc-womenswear-tryon-video-factory cost --clips 5 --duration 4
`);
}

function runNode(script, args) {
  const result = spawnSync(process.execPath, [script, ...args], {
    stdio: "inherit",
    shell: false
  });
  process.exit(result.status ?? 0);
}

async function copyIfMissing(src, dst) {
  try {
    await fs.access(dst);
  } catch {
    await fs.copyFile(src, dst);
  }
}

async function copyScenePack(targetDir) {
  const root = path.resolve(targetDir);
  const packDir = path.join(root, ".welopc", "packs", "opc-womenswear-tryon-video-factory");
  const skillDir = path.join(root, ".welopc", "skills", "opc-womenswear-tryon-video-factory");
  const manifestDir = path.join(root, ".welopc", "packs");

  await fs.mkdir(manifestDir, { recursive: true });
  await fs.cp(scenePackRoot, packDir, { recursive: true, force: true });
  await fs.cp(skillRoot, skillDir, { recursive: true, force: true });

  for (const dir of [
    "assets/product",
    "assets/person",
    "assets/motion",
    "assets/audio",
    "prompts",
    "media",
    "outputs/raw",
    "outputs/final",
    "reviews",
    "cost"
  ]) {
    await fs.mkdir(path.join(root, dir), { recursive: true });
  }

  await copyIfMissing(path.join(packDir, "templates", "project-brief.yaml"), path.join(root, "ai_video_project.yaml"));
  await copyIfMissing(path.join(packDir, "templates", "reference-roles.yaml"), path.join(root, "reference_roles.yaml"));
  await copyIfMissing(path.join(packDir, "templates", "multishot-plan.json"), path.join(root, "multishot_plan.json"));
  await copyIfMissing(path.join(packDir, "templates", "cost-ledger.csv"), path.join(root, "cost", "cost_ledger.csv"));

  const installerManifest = {
    name: "opc-womenswear-tryon-video-factory",
    title: "OPC 女装试穿带货视频工厂",
    packageName: "@ai-welopc/opc-womenswear-tryon-video-factory",
    scenePackRoot: packDir,
    skillRoot: skillDir,
    guide: path.join(packDir, "opc-womenswear-tryon-video-factory.md"),
    agentEntry: path.join(packDir, "AGENT_ENTRY.md"),
    installedAt: new Date().toISOString()
  };

  const guide = `# OPC 女装试穿带货视频工厂工作区

本工作区已接入 \`opc-womenswear-tryon-video-factory\`。

- Agent 首读：\`.welopc/packs/opc-womenswear-tryon-video-factory/AGENT_ENTRY.md\`
- 主说明：\`.welopc/packs/opc-womenswear-tryon-video-factory/opc-womenswear-tryon-video-factory.md\`
- 项目简报：\`ai_video_project.yaml\`
- 参考图角色：\`reference_roles.yaml\`
- 多镜头计划：\`multishot_plan.json\`
- 成本账本：\`cost/cost_ledger.csv\`

推荐流程：

1. 把商品图放入 \`assets/product/\`。
2. 把授权人物或虚拟人物参考放入 \`assets/person/\`。
3. 把模板视频抽帧或运镜说明放入 \`assets/motion/\`。
4. 填写 \`multishot_plan.json\`。
5. 运行 \`node .welopc/packs/opc-womenswear-tryon-video-factory/scripts/build-shot-prompts.mjs ./multishot_plan.json ./prompts\`。
6. 生成后运行成本核算和脱敏审计。
`;

  await fs.writeFile(path.join(manifestDir, "opc-womenswear-tryon-video-factory.json"), `${JSON.stringify(installerManifest, null, 2)}\n`, "utf8");
  await fs.writeFile(path.join(root, "WELOPC_OPC_WOMENSWEAR_TRYON_VIDEO_FACTORY.md"), guide, "utf8");

  return {
    root,
    files: [
      path.join(manifestDir, "opc-womenswear-tryon-video-factory.json"),
      path.join(root, "WELOPC_OPC_WOMENSWEAR_TRYON_VIDEO_FACTORY.md"),
      path.join(root, "ai_video_project.yaml"),
      path.join(root, "reference_roles.yaml"),
      path.join(root, "multishot_plan.json"),
      path.join(root, "cost", "cost_ledger.csv"),
      packDir,
      skillDir
    ]
  };
}

async function main() {
  const [command, ...rest] = process.argv.slice(2);

  if (!command || command === "-h" || command === "--help" || command === "help") {
    printHelp();
    return;
  }

  if (command === "--json") {
    console.log(JSON.stringify({ scenePackRoot, skillRoot, files }, null, 2));
    return;
  }

  if (command === "path") {
    console.log(scenePackRoot);
    return;
  }

  if (command === "init") {
    const target = rest[0];
    if (!target) throw new Error("Missing target directory. Example: opc-womenswear-tryon-video-factory init ./projects/womenswear-tryon-video-case");
    console.log(JSON.stringify(await copyScenePack(target), null, 2));
    return;
  }

  if (command === "cost") {
    runNode(files.costScript, rest);
    return;
  }

  if (command === "audit") {
    runNode(files.auditScript, rest);
    return;
  }

  if (command === "build-prompts") {
    runNode(files.promptBuilderScript, rest);
    return;
  }

  throw new Error(`Unknown command: ${command}`);
}

main().catch((error) => {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
});
