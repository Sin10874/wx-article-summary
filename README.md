# WeChat Article Curator

一个自动追踪指定微信公众号更新、用 AI 提炼核心内容、并以极简风格展示的个人信息流工具。

## 功能特点

- **自动抓取**：定时从 WeWe RSS 获取公众号文章
- **AI 分析**：使用 Claude API 智能提炼文章核心观点、金句和摘要
- **极简展示**：干净的阅读界面，专注内容本身
- **来源筛选**：按公众号筛选文章

## 技术栈

- **前端框架**：Next.js 15 (App Router)
- **样式**：Tailwind CSS
- **数据库**：Supabase (PostgreSQL)
- **文章来源**：WeWe RSS (自建)
- **AI 分析**：Claude API
- **定时任务**：GitHub Actions
- **部署**：Vercel

## 快速开始

### 前置要求

- Node.js 18+
- 自建 WeWe RSS 服务（参考 [wewe-rss](https://github.com/cooderl/wewe-rss)）
- Supabase 账号
- Claude API Key

### 安装

```bash
# 克隆项目
git clone https://github.com/your-username/wechat-article-curator.git
cd wechat-article-curator

# 安装依赖
npm install

# 复制环境变量配置
cp .env.local.example .env.local
```

### 配置环境变量

编辑 `.env.local` 文件，填入你的配置：

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx
SUPABASE_SERVICE_KEY=xxx

# Claude API
ANTHROPIC_API_KEY=sk-ant-xxx

# WeWe RSS
WEWE_RSS_BASE_URL=http://your-server:4000

# 安全密钥
CRON_SECRET=your-random-secret
```

### 数据库设置

在 Supabase 中创建以下表：

**subscriptions 表**

| 字段 | 类型 | 说明 |
|------|------|------|
| id | uuid | 主键 |
| name | text | 公众号名称 |
| rss_url | text | RSS 订阅地址 |
| created_at | timestamp | 创建时间 |
| is_active | boolean | 是否启用 |

**articles 表**

| 字段 | 类型 | 说明 |
|------|------|------|
| id | uuid | 主键 |
| subscription_id | uuid | 外键 |
| title | text | 文章标题 |
| source | text | 公众号名称 |
| original_url | text | 原文链接 |
| publish_time | timestamp | 发布时间 |
| raw_content | text | 原始正文 |
| summary | text | AI 摘要 |
| insights | jsonb | 核心观点 |
| quotes | jsonb | 金句 |
| analyzed_at | timestamp | 分析时间 |
| created_at | timestamp | 入库时间 |

### 运行

```bash
# 开发模式
npm run dev

# 生产构建
npm run build
npm start
```

访问 http://localhost:3000 查看应用。

## 使用方法

### 添加公众号订阅

1. 在 WeWe RSS 后台添加公众号
2. 复制生成的 RSS 地址
3. 在 Supabase 的 `subscriptions` 表中添加记录

### 手动抓取文章

```bash
# 方式一：运行脚本
./scripts/fetch.sh

# 方式二：调用 API
curl -X POST http://localhost:3000/api/fetch-articles \
  -H "Authorization: Bearer $CRON_SECRET" \
  -H "Content-Type: application/json"
```

### 自动抓取

配置 GitHub Actions 定时任务，参考 `.github/workflows/fetch.yml`。

## 项目结构

```
.
├── app/                    # Next.js App Router
│   ├── api/               # API 路由
│   ├── article/[id]/      # 文章详情页
│   └── page.tsx           # 首页
├── components/            # React 组件
├── lib/                   # 工具库
├── docs/                  # 文档
├── scripts/               # 脚本
└── wewe-rss/             # WeWe RSS 配置示例
```

## 文档

- [操作指南](docs/操作指南.md)
- [项目规格](docs/PROJECT_SPEC.md)
- [小白实操指南](docs/小白实操指南.md)

## Claude Code Skills

本项目包含两个 Claude Code Skills：

- **wechat-digest**：公众号文章分析助手，快速提炼文章核心价值
- **fetch-articles**：一键抓取公众号文章命令

## 费用估算

- **Claude API**：约 $0.02/篇
- **Supabase**：免费额度足够个人使用
- **Vercel**：免费额度足够个人使用
- **云服务器**：WeWe RSS 需要自建服务器

## License

MIT License - 详见 [LICENSE](LICENSE) 文件

## 致谢

- [WeWe RSS](https://github.com/cooderl/wewe-rss) - 微信公众号 RSS 生成服务
- [Supabase](https://supabase.com) - 开源 Firebase 替代品
- [Claude](https://www.anthropic.com/claude) - AI 助手
