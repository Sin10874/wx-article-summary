#!/bin/bash
# 一键抓取公众号文章脚本
# 自动启动开发服务器（如果未运行），抓取文章，然后关闭

# 获取脚本所在目录的父目录作为项目目录
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
PORT=3000
SERVER_STARTED_BY_SCRIPT=false

# 从 .env.local 读取 CRON_SECRET（如果存在）
if [ -f "$PROJECT_DIR/.env.local" ]; then
  export $(grep -E '^CRON_SECRET=' "$PROJECT_DIR/.env.local" | xargs)
fi

# 如果环境变量未设置，提示用户
if [ -z "$CRON_SECRET" ]; then
  echo "错误：请设置 CRON_SECRET 环境变量或在 .env.local 中配置"
  exit 1
fi

cd "$PROJECT_DIR"

# 检查开发服务器是否在运行
check_server() {
  curl -s -o /dev/null -w "%{http_code}" http://localhost:$PORT 2>/dev/null
}

# 启动开发服务器
start_server() {
  echo "正在启动开发服务器..."
  npm run dev > /dev/null 2>&1 &
  SERVER_PID=$!
  SERVER_STARTED_BY_SCRIPT=true

  # 等待服务器启动（最多30秒）
  for i in {1..30}; do
    if [ "$(check_server)" = "200" ]; then
      echo "开发服务器已启动"
      return 0
    fi
    sleep 1
  done

  echo "错误：开发服务器启动超时"
  exit 1
}

# 停止开发服务器
stop_server() {
  if [ "$SERVER_STARTED_BY_SCRIPT" = true ]; then
    echo "正在关闭开发服务器..."
    # 找到并杀死 Next.js 进程
    pkill -f "next dev" 2>/dev/null
    echo "开发服务器已关闭"
  fi
}

# 主流程
main() {
  # 检查服务器状态
  if [ "$(check_server)" != "200" ]; then
    start_server
  else
    echo "开发服务器已在运行"
  fi

  # 抓取文章
  echo "正在抓取文章..."
  RESULT=$(curl -s -X POST http://localhost:$PORT/api/fetch-articles \
    -H "Authorization: Bearer $CRON_SECRET" \
    -H "Content-Type: application/json")

  echo "$RESULT" | python3 -c "
import sys, json
try:
    d = json.load(sys.stdin)
    print(f\"抓取完成: 新文章 {d.get('fetched', 0)} 篇, 已分析 {d.get('analyzed', 0)} 篇\")
    if d.get('errors'):
        print(f\"错误: {d['errors']}\")
except:
    print('结果:', sys.stdin.read())
" 2>/dev/null || echo "$RESULT"

  echo "$(date '+%Y-%m-%d %H:%M:%S')"

  # 关闭服务器（如果是脚本启动的）
  stop_server
}

# 捕获退出信号，确保清理
trap stop_server EXIT

main
