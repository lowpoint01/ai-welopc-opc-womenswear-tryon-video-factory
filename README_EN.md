<h1 align="center"><img src="docs/readme/banner.svg" width="100%" alt="Try-On Studio"/></h1>

<p align="center"><a href="README.md">简体中文</a>　 /　 <b>English</b></p>

**Plan short fashion shots, keep garment details consistent and estimate generation costs before production.**

[`@ai-welopc/opc-womenswear-tryon-video-factory@0.1.0`](https://www.npmjs.com/package/@ai-welopc/opc-womenswear-tryon-video-factory) · Node.js 18+ · [MIT](LICENSE) · [WelOPC](https://github.com/lowpoint01/welopc.com)

A new camera angle can change the apparent neckline, color or waistline of a garment. Try-On Studio records product details separately from model and motion references, builds one text prompt per shot and lets a producer estimate costs before sending work to a video tool.

> Local tools create project files, prompts and estimates. Rendering, voice work and editing require separate production tools.

[Quick start](#quick-start) · [How it works](#how-it-works) · [Walkthrough](#walkthrough) · [Troubleshooting](#troubleshooting)

![Try-On Studio · cost](docs/readme/demo.gif)

*Animated replay of local command output, with shortened paths and selected results.*

## Quick start

Use an empty directory to avoid overwriting existing workspace files.

```bash
npx --yes --package=@ai-welopc/opc-womenswear-tryon-video-factory@0.1.0 opc-womenswear-tryon-video-factory cost --clips 5 --duration 4 --width 720 --height 1280 --fps 24 --price-rmb-per-mtoken 46
```

Five four-second clips at 720 × 1280 and 24 fps total 432,000 tokens. At the example rate of RMB 46 per million, the estimate is **RMB 19.872**. No paid job is submitted.

## Plan your first shot

```bash
npx --yes --package=@ai-welopc/opc-womenswear-tryon-video-factory@0.1.0 opc-womenswear-tryon-video-factory init ./lookbook
npx --yes --package=@ai-welopc/opc-womenswear-tryon-video-factory@0.1.0 opc-womenswear-tryon-video-factory path
npx --yes --package=@ai-welopc/opc-womenswear-tryon-video-factory@0.1.0 opc-womenswear-tryon-video-factory --json
npx --yes --package=@ai-welopc/opc-womenswear-tryon-video-factory@0.1.0 opc-womenswear-tryon-video-factory audit ./lookbook
```

1. Use the [brief](scene-pack/templates/project-brief.yaml) to lock the garment color, neckline, waist and hem. Assign each authorized image a [reference role](scene-pack/templates/reference-roles.yaml).
2. Give each shot one action in the [shot plan](scene-pack/templates/multishot-plan.json). Start with two to four seconds and handle speech and effects separately.
3. Record submitted durations in the [cost ledger](scene-pack/templates/cost-ledger.csv). Discarded footage may still incur charges. Review the [checklists](scene-pack/checklists) before delivery.

[Agent entry](scene-pack/AGENT_ENTRY.md) · [Prompts](scene-pack/prompts) · [Skill](skill)

Use the WelOPC CLI for the guide and manifest only. Use the standalone commands above for the full workspace.

```bash
npx @ai-welopc/cli@0.1.4 add opc-womenswear-tryon-video-factory
```

## How it works

```mermaid
flowchart LR
  References --> Plan --> Prompts
  Plan --> Estimate
  Prompts --> Review
```

Use the product image to define the garment, an authorized adult reference for model direction and a motion reference for framing and rhythm. Separate them in `reference_roles.yaml` so a movement revision leaves the garment description intact.

| Input | Decision | Used for |
| --- | --- | --- |
| `ai_video_project.yaml` | Selling point and aspect ratio | Acceptance criteria |
| `reference_roles.yaml` | Features each reference may affect | Continuity review |
| `multishot_plan.json` | `id`, `task`, `framing`, `action`, `camera`, `consistency` | One text file per shot |
| `cost/cost_ledger.csv` | Generated duration and billed retries | Reconcile with provider billing |

## Walkthrough

### build five shot prompts

After `init ./lookbook`, run this from the same parent directory. The first shot, `shot_01`, establishes the silhouette. For a front-fit shot, preserve color and neckline while changing the action and framing.

```bash
npx --package=@ai-welopc/opc-womenswear-tryon-video-factory@0.1.0 opc-womenswear-tryon-video-factory build-prompts ./lookbook/multishot_plan.json ./lookbook/prompts
node -p "require('fs').readdirSync('./lookbook/prompts').filter(x=>x.endsWith('.txt')).length"
```

The bundled plan produces five text files. Review framing, camera movement and continuity in `prompts/shot_01.txt`. The [builder](scene-pack/scripts/build-shot-prompts.mjs) reads only the plan JSON. Copy relevant YAML decisions into `global_prompt_parts` or individual shots.

## Budgeting for retries

The [estimator](scene-pack/scripts/calc-seedance-cost.mjs) uses the following formula and the price you supply. It never looks up provider rates.

```text
tokens_per_clip = seconds × width × height × fps / 1024
cost = tokens_per_clip × billable_clips × price_per_million / 1000000
```

With the demo settings, five successes and one free failure still cost RMB 19.872. Add `--failed-clips 1 --failed-charged` only if the failed attempt is billed. The estimate rises to RMB 23.8464.

## Troubleshooting

**Too few files?** Shots without an `id` are skipped. Duplicate IDs write to the same path. **Wrong duration?** The current builder uses fixed 9:16 and 3–4 second wording. Check the generated text if your production settings differ. Compare the [case study](scene-pack/examples/sanitized-womenswear-case.md) and [review sheet](scene-pack/checklists/video-review.md).

---

Reproduce the demo from a checkout · [bin/opc-womenswear-tryon-video-factory.js](bin/opc-womenswear-tryon-video-factory.js)

```bash
node bin/opc-womenswear-tryon-video-factory.js cost --clips 5 --duration 4 --width 720 --height 1280 --fps 24 --price-rmb-per-mtoken 46
```
