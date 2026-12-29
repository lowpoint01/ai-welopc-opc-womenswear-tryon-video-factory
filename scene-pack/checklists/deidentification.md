# 脱敏检查

公开交付、发布 npm 包、写公众号文章前必须检查：

- [ ] 没有 Windows 盘符路径、用户目录、微信临时目录或私有绝对路径。
- [ ] 没有 API Key、Cookie、token、secret、OTP。
- [ ] 没有服务端真实任务 ID。
- [ ] 没有未授权真人图片或客户原始素材。
- [ ] 没有真实第三方 logo、水印、品牌字。
- [ ] 没有旧平台品牌名或用户要求避免的品牌名。
- [ ] 没有声称“绕过审核”“规避风控”的表述。
- [ ] 成本示例使用抽象数字，不绑定客户账单。

建议运行：

```bash
npx @ai-welopc/opc-womenswear-tryon-video-factory audit ./your-project
```
