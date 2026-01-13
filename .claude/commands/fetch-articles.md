---
description: 一键抓取公众号文章并进行AI分析
---

# 抓取公众号文章

你的任务是帮用户一键抓取并分析最新的公众号文章。

## 执行步骤

1. **检查开发服务器状态**
   运行以下命令检查服务器是否在运行：
   ```bash
   curl -s -o /dev/null -w "%{http_code}" http://localhost:3000
   ```

2. **如果服务器未运行（返回非 200）**
   在后台启动开发服务器：
   ```bash
   npm run dev
   ```
   然后等待几秒让服务器启动完成。

3. **调用抓取 API**
   从 `.env.local` 获取 `CRON_SECRET` 环境变量，然后调用 API：
   ```bash
   # 读取环境变量
   source .env.local 2>/dev/null || true

   curl -s -X POST http://localhost:3000/api/fetch-articles \
     -H "Authorization: Bearer $CRON_SECRET" \
     -H "Content-Type: application/json"
   ```

4. **解析并展示结果**
   将 API 返回的 JSON 结果格式化展示给用户：
   - 新抓取的文章数量
   - 已分析的文章数量
   - 如果有错误，展示错误信息

## 注意事项

- 如果是你启动的开发服务器，在任务完成后不需要关闭它（用户可能还要用）
- 如果 API 调用失败，给用户明确的错误提示
- 微信登录状态由 wewe-rss 服务维护，如果抓取失败可能是登录已过期
