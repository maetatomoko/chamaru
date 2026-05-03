import { Hono } from 'hono'
import { handle } from 'hono/vercel'
import { streamText } from 'hono/streaming'
import { chamaruAgent } from '@/lib/mastra/agent'
import { getHistory, saveHistory, type ChatMessage } from '@/lib/session'

export const runtime = 'nodejs'

const app = new Hono().basePath('/api')

app.post('/chat', async (c) => {
  const { message, sessionId } = await c.req.json<{
    message: string
    sessionId: string
  }>()

  const history = getHistory(sessionId)
  const newHistory: ChatMessage[] = [
    ...history,
    { role: 'user', content: message },
  ]

  const output = await chamaruAgent.stream(newHistory)

  return streamText(c, async (stream) => {
    let assistantMessage = ''

    for await (const chunk of output.textStream) {
      assistantMessage += chunk
      await stream.write(chunk)
    }

    saveHistory(sessionId, [
      ...newHistory,
      { role: 'assistant', content: assistantMessage },
    ])
  })
})

export const POST = handle(app)
