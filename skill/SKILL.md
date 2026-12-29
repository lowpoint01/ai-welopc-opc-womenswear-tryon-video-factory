---
name: opc-womenswear-tryon-video-factory
description: 用于女装试穿带货 AI 视频工程化生产：用户给出女装商品图、人物参考、穿搭图、走秀/开箱/卖点展示视频模板、客户 demo，或要求拆解服装一致性、反推分镜提示词、规划运镜、叠加 TTS/BGM/SFX、核算视频模型费用、做抽帧复核、脱敏并打包成 WelOPC 场景包时使用。
---

# OPC 女装试穿带货视频工厂

## 快速使用

先读取场景包入口：

- `../scene-pack/AGENT_ENTRY.md`
- `../scene-pack/opc-womenswear-tryon-video-factory.md`

根据任务读取具体资源：

- 商品图/穿搭图拆解：`../scene-pack/prompts/image-and-outfit-deconstruction.md`
- 分镜和运镜：`../scene-pack/prompts/storyboard-and-camera-template.md`
- 单镜头视频提示词：`../scene-pack/prompts/video-shot-prompt-template.md`
- 音频 TTS/BGM/SFX：`../scene-pack/prompts/audio-tts-bgm-sfx-template.md`
- 复核：`../scene-pack/prompts/multimodal-review-template.md`
- 成本：运行 `../scene-pack/scripts/calc-seedance-cost.mjs`
- 脱敏：运行 `../scene-pack/scripts/audit-redaction.mjs`

## 默认工作流

1. 拆输入素材：商品、人物、模板视频、音频。
2. 明确参考图角色：人物只作视觉方向，商品作最高优先级锁定，模板只作运镜节奏。
3. 建立 5 镜头结构：完整上身、正面版型、细节、侧身/背面、收尾。
4. 每个镜头写独立提示词，每镜只做一个动作。
5. 生成后先抽帧复核，再决定是否单镜头重跑。
6. 口播、BGM、SFX 分轨处理，不依赖视频模型原声。
7. 成本按服务端实际提交任务核算。
8. 公开交付前必须脱敏。

## 工程边界

- 不自动提交付费视频任务。
- 不保存 API Key、Cookie、token、OTP。
- 不承诺绕过审核或风控。
- 不把未授权真人图、客户素材、任务 ID 或私有路径写入公开包。
- 不使用舞蹈动作作为女装电商主工作流。

## 输出建议

标准工作区应包含：

```text
ai_video_project.yaml
reference_roles.yaml
multishot_plan.json
prompts/shot_*.txt
reviews/video_review.md
cost/cost_ledger.csv
outputs/final/
```
