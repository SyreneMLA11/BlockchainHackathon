import { Mic, MicOff } from 'lucide-react'
import { useVoiceInput } from '../../hooks/useVoiceInput'

interface VoiceInputProps {
  onTranscript: (text: string) => void
}

export function VoiceInput({ onTranscript }: VoiceInputProps) {
  const { isListening, isSupported, startListening, stopListening } = useVoiceInput(onTranscript)

  if (!isSupported) {
    // TODO: Show explicit tooltip "Voice input requires Chrome or Edge"
    return null
  }

  return (
    <button
      type="button"
      onClick={isListening ? stopListening : startListening}
      className="relative flex items-center justify-center w-9 h-9 rounded-full transition-all"
      style={{
        color: isListening ? '#00F5C4' : '#94a3b8',
        background: isListening ? 'rgba(0,245,196,0.15)' : 'transparent',
      }}
      title={isListening ? 'Click to stop' : 'Click to speak'}
    >
      {isListening && <span className="mic-pulse" />}
      {isListening ? <Mic size={16} /> : <MicOff size={16} />}
    </button>
  )
}
