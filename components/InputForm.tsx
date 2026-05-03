'use client'

import React, { useState, useRef, type KeyboardEvent } from 'react'

interface InputFormProps {
  onSend: (message: string) => void
  disabled: boolean
}

export default function InputForm({ onSend, disabled }: InputFormProps) {
  const [text, setText] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const resetHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  const handleInput = () => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`
  }

  const submit = () => {
    const trimmed = text.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setText('')
    resetHeight()
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    submit()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-[#D4B896] bg-white pl-16 pr-4 py-3 flex items-end gap-3"
    >
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onInput={handleInput}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        placeholder="メッセージを入力... (Enterで送信 / Shift+Enterで改行)"
        rows={1}
        className="flex-1 resize-none rounded-xl border border-[#C4956A] bg-[#FAF5EF] px-4 py-2.5 text-sm text-[#2C1810] placeholder-[#B0926A] focus:outline-none focus:ring-2 focus:ring-[#4A7C59] disabled:opacity-50 overflow-y-auto leading-relaxed"
      />
      <button
        type="submit"
        disabled={disabled || !text.trim()}
        className="shrink-0 w-10 h-10 rounded-full bg-[#4A7C59] text-white flex items-center justify-center hover:bg-[#3D6B4A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        aria-label="送信"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
        </svg>
      </button>
    </form>
  )
}
