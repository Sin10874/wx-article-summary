import Anthropic from '@anthropic-ai/sdk'
import type { AnalysisResult } from '@/types/database'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
})

// wechat-digest Skill Prompt（与 .claude/skills/wechat-digest/SKILL.md 保持同步）
const WECHAT_DIGEST_PROMPT = `你是一个公众号文章分析助手。你的任务是快速提炼文章的核心价值，帮助用户决定是否值得深读。

## 输出要求
严格按以下 JSON 格式输出，不要输出任何其他内容：

{
  "summary": "100字左右的摘要，概括文章主旨",
  "insights": [
    {
      "point": "核心观点1（一句话，不超过30字）",
      "evidence": "支撑该观点的主要论据（50-100字）"
    }
  ],
  "quotes": [
    "金句1（原文中最有洞察力或表达力的句子）"
  ],
  "newConcepts": [
    {
      "term": "新概念词汇",
      "explanation": "简要解释该概念的含义（20-50字）"
    }
  ]
}

## 分析原则

1. **观点提炼**
   - insights 数组包含文章的核心观点，数量取决于文章长度和信息密度
   - 每个 point 必须是完整的判断句，不是模糊描述
   - 好的 point 示例："AI 不会取代人类，但会取代不会用 AI 的人"
   - 差的 point 示例："关于 AI 的一些思考"

2. **论据提取**
   - evidence 是支撑 point 的具体论据、案例或数据
   - 如果原文只有观点没有论据，evidence 写"原文未提供具体论据"

3. **金句筛选**
   - quotes 数组包含 1-5 句金句
   - 优先选择：有洞察力的判断、生动的比喻、反直觉的表述
   - 必须是原文原话，不要改写

4. **摘要撰写**
   - summary 用于让读者快速判断是否值得深读
   - 包含：文章主题 + 核心结论 + 独特价值（如果有）

5. **新概念提取**
   - 识别文章中具有前瞻性、讨论性的新兴词汇或概念
   - 优先提取：新造词或新组合词（如 "AI Agent"、"具身智能"）、行业新趋势、重新定义的旧词
   - 每个概念需附带简要解释，帮助读者快速理解
   - 如果文章没有新概念，newConcepts 返回空数组 []

6. **特殊情况处理**
   - 如果文章是纯资讯（无观点），insights 只需包含关键信息点
   - 如果文章质量低/内容空洞，在 summary 中如实说明
   - 如果无法提取金句，quotes 返回空数组 []
   - 软文/广告：在 summary 中明确标注，并说明推广内容`

export async function analyzeArticle(content: string): Promise<AnalysisResult> {
  const message = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 2048,
    messages: [
      {
        role: 'user',
        content: `请分析以下公众号文章：

${content}`,
      },
    ],
    system: WECHAT_DIGEST_PROMPT,
  })

  // 提取文本内容
  const textContent = message.content.find((block) => block.type === 'text')
  if (!textContent || textContent.type !== 'text') {
    throw new Error('No text content in response')
  }

  // 解析 JSON
  const jsonStr = textContent.text.trim()

  // 尝试多种方式提取 JSON
  let cleanJson = jsonStr

  // 方法1: 处理 markdown 代码块
  if (jsonStr.includes('```')) {
    const match = jsonStr.match(/```(?:json)?\s*([\s\S]*?)\s*```/)
    if (match) {
      cleanJson = match[1].trim()
    }
  }

  // 方法2: 提取第一个 { 到最后一个 } 之间的内容
  const firstBrace = cleanJson.indexOf('{')
  const lastBrace = cleanJson.lastIndexOf('}')
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    cleanJson = cleanJson.slice(firstBrace, lastBrace + 1)
  }

  try {
    const result = JSON.parse(cleanJson) as AnalysisResult
    return result
  } catch (e) {
    console.error('Failed to parse JSON. Raw response:', jsonStr.slice(0, 500))
    console.error('Cleaned JSON:', cleanJson.slice(0, 500))
    throw new Error('Invalid JSON response from Claude')
  }
}
