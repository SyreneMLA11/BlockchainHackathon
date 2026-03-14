import { useState, useRef, type KeyboardEvent } from 'react'
import { Send } from 'lucide-react'
import { VoiceInput } from './VoiceInput'

interface InputBarProps {
  onSend: (text: string) => void
  disabled?: boolean
}

export function InputBar({ onSend, disabled }: InputBarProps) {
  const [value, setValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  function submit() {
    const text = value.trim()
    if (!text || disabled) return
    onSend(text)
    setValue('')
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  function handleInput() {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`
  }

  return (
    <div className="border-t border-[#1e1e2e] bg-[#0a0a0f] p-3">
      <div className="flex items-end gap-2 rounded-xl border border-[#2e2e45] bg-[#12121a] px-3 py-2
        focus-within:border-[#7c3aed]/50 transition-colors">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          disabled={disabled}
          placeholder="Ask about prices, run analysis, or execute trades..."
          rows={1}
          className="flex-1 bg-transparent text-sm text-[#e2e8f0] placeholder-[#64748b] resize-none outline-none
            leading-relaxed disabled:opacity-50"
          style={{ minHeight: '24px', maxHeight: '120px' }}
        />
        <div className="flex items-center gap-1.5 pb-0.5">
          <VoiceInput onTranscript={text => setValue(prev => prev ? `${prev} ${text}` : text)} />
          <button
            onClick={submit}
            disabled={!value.trim() || disabled}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all
              bg-[#7c3aed] hover:bg-[#9d5cf5] text-white disabled:opacity-30 disabled:cursor-not-allowed"
            style={{ boxShadow: value.trim() ? '0 0 10px rgba(124,58,237,0.4)' : 'none' }}
          >
            <Send size={13} />
          </button>
        </div>
      </div>
      <p className="text-[10px] text-[#64748b] mt-1.5 text-center">
        Enter to send · Shift+Enter for newline
      </p>
    </div>
  )
}
