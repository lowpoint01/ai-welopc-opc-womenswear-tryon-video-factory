<h1 align="center"><img src="docs/readme/banner.svg" width="100%" alt="Try-On Studio"/></h1>

<p align="center"><b>简体中文</b>　 /　 <a href="README_EN.md">English</a></p>

**把一条女装试穿视频拆成短镜头，锁定服装细节，并在生成之前估算预算。**

[`@ai-welopc/opc-womenswear-tryon-video-factory@0.1.0`](https://www.npmjs.com/package/@ai-welopc/opc-womenswear-tryon-video-factory) · Node.js 18+ · [MIT](LICENSE) · [WelOPC](https://github.com/lowpoint01/welopc.com)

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



---

从源码复现演示 · [bin/opc-womenswear-tryon-video-factory.js](bin/opc-womenswear-tryon-video-factory.js)

```bash
node bin/opc-womenswear-tryon-video-factory.js cost --clips 5 --duration 4 --width 720 --height 1280 --fps 24 --price-rmb-per-mtoken 46
```
