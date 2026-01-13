/**
 * 带指数退避的重试工具函数
 * @param fn 要执行的异步函数
 * @param maxRetries 最大重试次数，默认 3 次
 * @returns 函数执行结果
 */
export async function withRetry<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3
): Promise<T> {
  let lastError: Error | null = null

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn()
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error))
      const isLastAttempt = attempt === maxRetries - 1

      if (isLastAttempt) {
        break
      }

      // 指数退避：1s, 2s, 4s
      const delay = Math.pow(2, attempt) * 1000
      console.log(
        `Attempt ${attempt + 1} failed: ${lastError.message}. Retrying in ${delay}ms...`
      )
      await new Promise((resolve) => setTimeout(resolve, delay))
    }
  }

  throw lastError
}

/**
 * 延迟执行
 * @param ms 延迟毫秒数
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
