'use client'

import { useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble'

export interface Message {
  role: 'user' | 'assistant'
  content: string
  streaming?: boolean
}

interface ChatWindowProps {
  messages: Message[]
}

export default function ChatWindow({ messages }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
      {messages.length === 0 && (
        <div className="flex flex-col items-center justify-center h-full gap-3 text-[#8B5E3C] opacity-60">
          <div className="w-16 h-16 rounded-full bg-[#4A7C59] flex items-center justify-center text-white text-2xl font-bold">
            C
          </div>
          <p className="text-sm">ご用件をお気軽にお申し付けください。</p>
        </div>
      )}
      {messages.map((msg, i) => (
        <MessageBubble
          key={i}
          role={msg.role}
          content={msg.content}
          streaming={msg.streaming}
        />
      ))}
      <div ref={bottomRef} />
    </div>
  )
}
