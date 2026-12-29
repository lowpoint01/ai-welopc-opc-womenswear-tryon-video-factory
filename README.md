# @ai-welopc/opc-womenswear-tryon-video-factory

女装试穿视频工作流，包含分镜提示、审核清单和成本估算工具。

[npm · @ai-welopc/opc-womenswear-tryon-video-factory@0.1.0](https://www.npmjs.com/package/@ai-welopc/opc-womenswear-tryon-video-factory) · [MIT](LICENSE) · [WelOPC](https://github.com/lowpoint01/welopc.com)

本仓库以 npm 公开发行版 `0.1.0` 为起点。运行环境为 Node.js 18 或更高版本。

WelOPC 女装试穿带货视频工程化场景包。用于把女装商品图、人物参考、穿搭图、走秀/开箱/卖点展示视频模板或客户 demo，拆成可复用的多镜头 AI 视频生产链路。

这个包是脱敏沉淀版：不包含用户素材、真实人物图、API Key、Cookie、任务 ID、私有路径或第三方平台敏感名称。

## 安装

通过 WelOPC CLI 接入：

```bash
npx @ai-welopc/cli add opc-womenswear-tryon-video-factory
```

直接初始化到项目：

```bash
npx @ai-welopc/opc-womenswear-tryon-video-factory init ./projects/womenswear-tryon-video-case
```

查看场景包路径：

```bash
npx @ai-welopc/opc-womenswear-tryon-video-factory path
npx @ai-welopc/opc-womenswear-tryon-video-factory --json
```

估算视频生成成本：

```bash
npx @ai-welopc/opc-womenswear-tryon-video-factory cost --clips 5 --duration 4 --width 720 --height 1280 --fps 24 --price-rmb-per-mtoken 46
```

脱敏审计：

```bash
npx @ai-welopc/opc-womenswear-tryon-video-factory audit ./projects/womenswear-tryon-video-case
```

## 包含内容

- `scene-pack/AGENT_ENTRY.md`：agent 首读入口。
- `scene-pack/opc-womenswear-tryon-video-factory.md`：完整女装试穿带货视频工程化方法论。
- `scene-pack/prompts/`：图片拆解、分镜、单镜头视频、音频、复核提示词。
- `scene-pack/templates/`：项目简报、参考图角色、5 镜头计划、成本账本。
- `scene-pack/checklists/`：脱敏、预检、视频质量、平台风险、成本控制清单。
- `scene-pack/scripts/`：成本核算、脱敏审计、分镜提示词生成脚本。
- `skill/`：Codex 可识别的 Skill 入口，方便 agent 自动触发。

## 核心原则

1. 先拆素材，再生成视频。
2. 服装是最高优先级资产，颜色、品类、领口、肩带、腰线和下摆必须锁定。
3. 单镜头只做一个动作，优先 2-4 秒短镜头再剪辑合成。
4. 视频模型不直接承载全部工作，口播、BGM、SFX 分轨后期处理。
5. 成本按提交到服务端的生成量计算，不按最终裁剪后的成片秒数计算。
6. 不承诺绕过平台审核；通过低风险商品展示、脱敏参考图和复核清单降低返工。

## 边界

这个包只提供工程化模板、提示词结构、成本核算和脱敏审计。不自动提交付费视频任务，不存储密钥，不绕过风控，不发布未经授权的真实人物或品牌素材。
