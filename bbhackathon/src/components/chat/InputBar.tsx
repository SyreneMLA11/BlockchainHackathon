import { useState, type KeyboardEvent } from 'react'
import { Send } from 'lucide-react'
import { VoiceInput } from './VoiceInput'
import { useChat } from '../../hooks/useChat'
import { useChatStore } from '../../store/chatStore'

const SUGGESTIONS = [
  'Is now a good time to buy ETH?',
  'Check price BTC',
  'Show leaderboard',
  'Buy 0.1 SOL',
]

export function InputBar() {
  const [text, setText] = useState('')
  const { sendMessage } = useChat()
  const { isLoading } = useChatStore()

  const submit = () => {
    if (!text.trim() || isLoading) return
    sendMessage(text.trim())
    setText('')
  }

  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <div className="shrink-0 border-t border-[#1e2a3b] bg-[#111827] p-3">
      {/* Quick suggestions */}
      {text.length === 0 && (
        <div className="flex gap-2 mb-2 flex-wrap">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => setText(s)}
              className="text-xs text-[#94a3b8] border border-[#1e2a3b] rounded px-2 py-1 hover:border-[#00F5C4] hover:text-[#00F5C4] transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-end gap-2">
        <VoiceInput onTranscript={(t) => setText(t)} />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKey}
          placeholder="Ask anything... 'Is now a good time to buy ETH?'"
          rows={1}
          className="flex-1 resize-none rounded-lg border border-[#1e2a3b] bg-[#0A0E1A] px-4 py-2.5 text-sm text-[#e2e8f0] placeholder-[#94a3b8] outline-none focus:border-[#00F5C4]/50 transition-colors font-mono"
          style={{ minHeight: '42px', maxHeight: '120px' }}
          disabled={isLoading}
        />
        <button
          onClick={submit}
          disabled={!text.trim() || isLoading}
          className="flex items-center justify-center w-10 h-10 rounded-lg transition-all disabled:opacity-40"
          style={{ background: text.trim() ? '#00F5C4' : '#1a2235' }}
        >
          <Send size={15} style={{ color: text.trim() ? '#000' : '#94a3b8' }} />
        </button>
      </div>
    </div>
  )
}
