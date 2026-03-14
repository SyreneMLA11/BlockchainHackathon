import { useState, useRef } from 'react'
import { Mic, MicOff } from 'lucide-react'

interface VoiceInputProps {
  onTranscript: (text: string) => void
}

// Minimal interface for browser Speech Recognition API
interface ISpeechRecognition {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
  start(): void
  stop(): void
}
type SpeechRecognitionCtor = new () => ISpeechRecognition
declare const webkitSpeechRecognition: SpeechRecognitionCtor | undefined

export function VoiceInput({ onTranscript }: VoiceInputProps) {
  const [listening, setListening] = useState(false)
  const recognitionRef = useRef<ISpeechRecognition | null>(null)

  function toggle() {
    const SR: SpeechRecognitionCtor | undefined =
      (typeof window !== 'undefined' && 'SpeechRecognition' in window)
        ? (window as unknown as { SpeechRecognition: SpeechRecognitionCtor }).SpeechRecognition
        : (typeof webkitSpeechRecognition !== 'undefined' ? webkitSpeechRecognition : undefined)

    if (!SR) {
      alert('Voice input is not supported in this browser. Try Chrome or Edge.')
      return
    }

    if (listening) {
      recognitionRef.current?.stop()
      setListening(false)
      return
    }

    const recognition = new SR()
    recognition.lang = 'en-US'
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript
      onTranscript(transcript)
      setListening(false)
    }
    recognition.onerror = () => setListening(false)
    recognition.onend = () => setListening(false)

    recognition.start()
    recognitionRef.current = recognition
    setListening(true)
  }

  return (
    <div className="relative flex items-center justify-center">
      {listening && (
        <span
          className="pulse-ring absolute inset-0 rounded-full border-2 border-[#00ff88]"
          style={{ boxShadow: '0 0 8px rgba(0,255,136,0.4)' }}
        />
      )}
      <button
        onClick={toggle}
        title={listening ? 'Stop listening' : 'Voice input'}
        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all
          ${listening
            ? 'bg-[#00ff88]/20 text-[#00ff88] border border-[#00ff88]/50'
            : 'bg-[#1a1a27] text-[#64748b] hover:text-[#94a3b8] hover:bg-[#2e2e45] border border-[#1e1e2e]'
          }`}
      >
        {listening ? <MicOff size={14} /> : <Mic size={14} />}
      </button>
    </div>
  )
}
