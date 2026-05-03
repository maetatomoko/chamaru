interface MessageBubbleProps {
  role: 'user' | 'assistant'
  content: string
  streaming?: boolean
}

export default function MessageBubble({ role, content, streaming }: MessageBubbleProps) {
  const isUser = role === 'user'

  return (
    <div className={`flex items-end gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-[#4A7C59] flex items-center justify-center text-white text-xs font-bold shrink-0">
          C
        </div>
      )}

      <div
        className={`max-w-[88%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed break-words ${
          isUser
            ? 'bg-[#8B5E3C] text-[#FAF5EF] rounded-br-sm'
            : 'bg-white text-[#2C1810] border border-[#7AAE8A] rounded-bl-sm shadow-sm'
        }`}
      >
        {content === '' && streaming ? (
          <span className="flex gap-1 items-center h-4">
            <span className="typing-dot w-1.5 h-1.5 rounded-full bg-[#4A7C59] inline-block" />
            <span className="typing-dot w-1.5 h-1.5 rounded-full bg-[#4A7C59] inline-block" />
            <span className="typing-dot w-1.5 h-1.5 rounded-full bg-[#4A7C59] inline-block" />
          </span>
        ) : (
          <span className="whitespace-pre-wrap">{content}</span>
        )}
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-full bg-[#C4956A] flex items-center justify-center text-white text-xs font-bold shrink-0">
          You
        </div>
      )}
    </div>
  )
}
