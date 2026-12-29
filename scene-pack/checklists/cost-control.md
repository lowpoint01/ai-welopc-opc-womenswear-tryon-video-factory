# 成本控制清单

- [ ] 区分“最终成片秒数”和“服务端生成秒数”。
- [ ] 记录每次提交的 task id，但公开交付前脱敏。
- [ ] 记录成功、失败、running、误提交。
- [ ] 失败镜头只重跑单镜头。
- [ ] 误提交任务要进入成本账本。
- [ ] 失败任务是否计费以平台账单为准，账本中标记为可能计费。
- [ ] 每次正式执行前设置最大 clips、最大重试次数和成本上限。

估算公式：

```text
tokens = clips * duration_sec * width * height * fps / 1024
cost = tokens / 1,000,000 * price_per_million_tokens
```

