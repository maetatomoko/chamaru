export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

const sessions = new Map<string, ChatMessage[]>()

export function getHistory(sessionId: string): ChatMessage[] {
  return sessions.get(sessionId) ?? []
}

export function saveHistory(sessionId: string, messages: ChatMessage[]): void {
  sessions.set(sessionId, messages)
}
