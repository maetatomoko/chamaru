'use client'

import { useState, useCallback, useEffect } from 'react'
import ChatWindow, { type Message } from '@/components/ChatWindow'
import InputForm from '@/components/InputForm'

export default function Home() {
  const [sessionId, setSessionId] = useState<string>('')

  useEffect(() => {
    setSessionId(crypto.randomUUID())
  }, [])
  const [messages, setMessages] = useState<Message[]>([])
  const [isStreaming, setIsStreaming] = useState(false)

  const sendMessage = useCallback(async (text: string) => {
    if (isStreaming) return

    setMessages((prev) => [...prev, { role: 'user', content: text }])
    setIsStreaming(true)
    setMessages((prev) => [...prev, { role: 'assistant', content: '', streaming: true }])

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, sessionId }),
      })

      if (!response.body) throw new Error('No response body')

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let accumulated = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        accumulated += decoder.decode(value, { stream: true })
        setMessages((prev) => {
          const updated = [...prev]
          updated[updated.length - 1] = {
            role: 'assistant',
            content: accumulated,
            streaming: true,
          }
          return updated
        })
      }

      setMessages((prev) => {
        const updated = [...prev]
        updated[updated.length - 1] = { role: 'assistant', content: accumulated }
        return updated
      })
    } catch {
      setMessages((prev) => {
        const updated = [...prev]
        updated[updated.length - 1] = {
          role: 'assistant',
          content: '申し訳ございません。通信エラーが発生いたしました。恐れ入りますが、もう一度お試しいただけますでしょうか。',
        }
        return updated
      })
    } finally {
      setIsStreaming(false)
    }
  }, [isStreaming, sessionId])

  return (
    <div className="flex flex-col h-full bg-[#FAF5EF]">
      <header className="bg-[#5C3A1E] text-[#FAF5EF] px-4 py-3 flex items-center gap-3 shadow-md shrink-0">
        <div className="w-10 h-10 rounded-full bg-[#4A7C59] flex items-center justify-center text-white font-bold text-lg">
          C
        </div>
        <div>
          <p className="font-semibold leading-tight">CHAMARU（ちゃまる）</p>
          <p className="text-xs text-[#C4956A]">カスタマーサービス担当者</p>
        </div>
      </header>

      <ChatWindow messages={messages} />

      <InputForm onSend={sendMessage} disabled={isStreaming} />
    </div>
  )
}
