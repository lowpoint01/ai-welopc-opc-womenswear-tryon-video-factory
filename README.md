<h1 align="center"><img src="docs/readme/banner.svg" width="100%" alt="Try-On Studio"/></h1>

<p align="center"><b>简体中文</b>　 /　 <a href="README_EN.md">English</a></p>

**把一条女装试穿视频拆成短镜头，锁定服装细节，并在生成之前估算预算。**

[`@ai-welopc/opc-womenswear-tryon-video-factory@0.1.0`](https://www.npmjs.com/package/@ai-welopc/opc-womenswear-tryon-video-factory) · Node.js 18+ · [MIT](LICENSE) · [WelOPC](https://github.com/lowpoint01/welopc.com)

给电商团队拍一条新品展示视频，最容易返工的地方是换了镜头后领口、颜色或腰线跟着变了。Try-On Studio 把商品细节与人物、动作参考分开记录，再为每个镜头生成独立的文本提示。制作人可以在送入外部视频工具前估算成本。

> 本地工具生成项目文件、提示词和估算结果。视频渲染、配音与剪辑需要另外的制作工具。

[快速开始](#快速开始) · [工作原理](#工作原理) · [实战](#实战) · [常见问题](#常见问题)

![Try-On Studio · cost](docs/readme/demo.gif)

*根据本地命令的实际输出重排演示，路径已缩短，部分输出已省略。*

## 快速开始

在空目录中试用，避免覆盖同名工作区文件。

```bash
npx --yes --package=@ai-welopc/opc-womenswear-tryon-video-factory@0.1.0 opc-womenswear-tryon-video-factory cost --clips 5 --duration 4 --width 720 --height 1280 --fps 24 --price-rmb-per-mtoken 46
```

示例按 5 段 × 4 秒、720 × 1280、24 fps 计算。共 432,000 tokens，按每百万 46 元估算为 **19.872 元**。这是输入单价下的算例，未提交付费任务。

## 规划第一个镜头

```bash
npx --yes --package=@ai-welopc/opc-womenswear-tryon-video-factory@0.1.0 opc-womenswear-tryon-video-factory init ./lookbook
npx --yes --package=@ai-welopc/opc-womenswear-tryon-video-factory@0.1.0 opc-womenswear-tryon-video-factory path
npx --yes --package=@ai-welopc/opc-womenswear-tryon-video-factory@0.1.0 opc-womenswear-tryon-video-factory --json
npx --yes --package=@ai-welopc/opc-womenswear-tryon-video-factory@0.1.0 opc-womenswear-tryon-video-factory audit ./lookbook
```

1. 在 [项目简报](scene-pack/templates/project-brief.yaml) 写下服装颜色、领口、腰线和下摆。用 [参考图角色表](scene-pack/templates/reference-roles.yaml) 标注每张授权图片的用途。
2. 打开 [多镜头计划](scene-pack/templates/multishot-plan.json)，每个镜头只安排一个动作。建议每段 2–4 秒，口播和音效单独处理。
3. 用 [成本账本](scene-pack/templates/cost-ledger.csv) 记录提交生成的时长，剪掉的片段也可能计费。交付前逐项完成 [检查清单](scene-pack/checklists)。

[Agent entry](scene-pack/AGENT_ENTRY.md) · [Prompts](scene-pack/prompts) · [Skill](skill)

通过 WelOPC CLI 只安装指南和清单，完整工作区使用上面的独立命令。

```bash
npx @ai-welopc/cli@0.1.4 add opc-womenswear-tryon-video-factory
```

## 工作原理

```mermaid
flowchart LR
  References[参考素材] --> Plan[镜头计划] --> Prompts[提示词]
  Plan[镜头计划] --> Estimate[成本估算]
  Prompts[提示词] --> Review[复核]
```

商品图决定衣服长什么样，人物图提供已授权的成年模特方向，动作参考只决定景别与节奏。把三者分别记在 `reference_roles.yaml` 中，重做动作时就能保持服装描述不变。

| 输入文件 | 需要决定的内容 | 下游用途 |
| --- | --- | --- |
| `ai_video_project.yaml` | 卖点与交付比例 | 复核交付目标 |
| `reference_roles.yaml` | 每张图片允许影响的特征 | 核对商品一致性 |
| `multishot_plan.json` | `id`, `task`, `framing`, `action`, `camera`, `consistency` | 每个镜头写一个文本文件 |
| `cost/cost_ledger.csv` | 生成时长与计费重试 | 与实际服务账单核对 |

## 实战

### 为五个镜头生成提示词

完成 `init ./lookbook` 后，在同一父目录运行。以第一镜为例，`shot_01` 展示全身轮廓。下一镜改为正面版型时，保留商品颜色和领口描述，只更换动作与构图。

```bash
npx --package=@ai-welopc/opc-womenswear-tryon-video-factory@0.1.0 opc-womenswear-tryon-video-factory build-prompts ./lookbook/multishot_plan.json ./lookbook/prompts
node -p "require('fs').readdirSync('./lookbook/prompts').filter(x=>x.endsWith('.txt')).length"
```

原模板输出 5 份文本。检查 `prompts/shot_01.txt` 中的构图、运镜和一致性要求。当前 [生成器](scene-pack/scripts/build-shot-prompts.mjs) 只读取计划 JSON，其他 YAML 文件中的要求需要手工同步到 `global_prompt_parts` 或镜头字段。

## 如何估计返工预算

本包的 [估算模型](scene-pack/scripts/calc-seedance-cost.mjs) 使用以下公式。它只反映输入参数，不会查询服务商价格。

```text
tokens_per_clip = seconds × width × height × fps / 1024
cost = tokens_per_clip × billable_clips × price_per_million / 1000000
```

沿用演示的单价和尺寸。5 段成功、1 段失败，失败免费时仍为 19.872 元。只有供应商也收取失败费用时才加 `--failed-clips 1 --failed-charged`，此时为 23.8464 元。

## 常见问题

**文件少于镜头数？** 缺少 `id` 的镜头会跳过，重复编号会写入同一路径。**时长不一致？** 当前生成器文本固定写入竖屏 9:16、3–4 秒，调整其他比例或时长后需复核文本。交付前对照 [样例](scene-pack/examples/sanitized-womenswear-case.md) 和 [视频复核表](scene-pack/checklists/video-review.md)。

---

从源码复现演示 · [bin/opc-womenswear-tryon-video-factory.js](bin/opc-womenswear-tryon-video-factory.js)

```bash
node bin/opc-womenswear-tryon-video-factory.js cost --clips 5 --duration 4 --width 720 --height 1280 --fps 24 --price-rmb-per-mtoken 46
```
