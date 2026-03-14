import { useState, useRef, useCallback, useEffect } from 'react'

// TODO: Handle browser permission denial with a user-facing message
// TODO: Add error handling for SpeechRecognitionError types

interface UseVoiceInput {
  isListening: boolean
  transcript: string
  isSupported: boolean
  startListening: () => void
  stopListening: () => void
  clearTranscript: () => void
}

export function useVoiceInput(onFinal?: (text: string) => void): UseVoiceInput {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const recognitionRef = useRef<SpeechRecognition | null>(null)

  const isSupported =
    typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)

  const startListening = useCallback(() => {
    if (!isSupported || isListening) return

    const SpeechRecognition =
      window.SpeechRecognition || (window as unknown as { webkitSpeechRecognition: typeof window.SpeechRecognition }).webkitSpeechRecognition
    const recognition = new SpeechRecognition()

    recognition.continuous = false
    recognition.interimResults = true
    recognition.lang = 'en-US'

    recognition.onresult = (event) => {
      let interim = ''
      let final = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript
        } else {
          interim += event.results[i][0].transcript
        }
      }
      setTranscript(final || interim)
      if (final && onFinal) onFinal(final.trim())
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    recognition.onerror = () => {
      // TODO: Surface error type to user (e.g., 'not-allowed' = mic permission denied)
      setIsListening(false)
    }

    recognitionRef.current = recognition
    recognition.start()
    setIsListening(true)
    setTranscript('')
  }, [isListening, isSupported, onFinal])

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop()
    setIsListening(false)
  }, [])

  const clearTranscript = useCallback(() => setTranscript(''), [])

  useEffect(() => {
    return () => recognitionRef.current?.stop()
  }, [])

  return { isListening, transcript, isSupported, startListening, stopListening, clearTranscript }
}
