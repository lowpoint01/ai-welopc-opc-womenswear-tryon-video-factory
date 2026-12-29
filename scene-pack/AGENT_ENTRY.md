# Agent 首读入口：OPC 女装试穿带货视频工厂

当用户要求做 AI 视频带货、穿搭图转视频、商品图换装、视频模板拆解、分镜提示词、视频成本核算、音频 TTS/BGM/SFX 或复盘时，先读取本文件。

## 最短路径

1. 读取 `opc-womenswear-tryon-video-factory.md`，确定完整工作流。
2. 按输入类型读取对应提示词：
   - 商品图/人物图拆解：`prompts/image-and-outfit-deconstruction.md`
   - 5 镜头分镜：`prompts/storyboard-and-camera-template.md`
   - 单镜头视频：`prompts/video-shot-prompt-template.md`
   - 音频包装：`prompts/audio-tts-bgm-sfx-template.md`
   - 复核：`prompts/multimodal-review-template.md`
3. 创建或读取项目配置：
   - `templates/project-brief.yaml`
   - `templates/reference-roles.yaml`
   - `templates/multishot-plan.json`
4. 生成前必须跑清单：
   - `checklists/preflight.md`
   - `checklists/deidentification.md`
5. 生成后必须跑清单：
   - `checklists/video-review.md`
   - `checklists/cost-control.md`

## 强制边界

- 不把带真人的人脸图直接发布到公开模板或 npm 包。
- 不在提示词、日志、文章和最终回复里输出密钥、Cookie、token、任务 ID 或用户本地私有路径。
- 不承诺“稳定绕过审核”或“规避风控”。
- 不用舞蹈动作作为电商女装主工作流；优先使用走位、转身、整理衣角、摸面料和商品细节展示。
- 计费按提交到服务端的生成秒数/任务数算，不按最终裁剪后的成片秒数算。

## 常用命令

```bash
npx @ai-welopc/opc-womenswear-tryon-video-factory init ./projects/womenswear-tryon-video-case
npx @ai-welopc/opc-womenswear-tryon-video-factory cost --clips 5 --duration 4 --width 720 --height 1280 --fps 24 --price-rmb-per-mtoken 46
npx @ai-welopc/opc-womenswear-tryon-video-factory audit ./projects/womenswear-tryon-video-case
node .welopc/packs/opc-womenswear-tryon-video-factory/scripts/build-shot-prompts.mjs ./multishot_plan.json ./prompts
```
