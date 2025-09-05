import { useState, useEffect, useRef, useCallback } from "react";

// Declaración global para que TS no se queje
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

interface UseVoiceRecognitionParams {
  onSpeechStart?: () => void;
  onSpeechEnd?: () => void;
  onResult?: (text: string) => void;
  lang?: string;
}

export const useVoiceRecognition = ({
  onSpeechStart,
  onSpeechEnd,
  onResult,
  lang = "es-ES",
}: UseVoiceRecognitionParams) => {
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.error(
        "❌ La API de SpeechRecognition no es compatible con este navegador."
      );
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = lang;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onspeechstart = () => {
      onSpeechStart?.();
    };

    recognition.onspeechend = () => {
      onSpeechEnd?.();
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[event.results.length - 1][0].transcript;
      onResult?.(transcript);
    };

    recognition.onerror = (event: any) => {
      console.error("⚠️ Error en el reconocimiento de voz:", event.error);
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
    };
  }, [onSpeechStart, onSpeechEnd, onResult, lang]);

  const startListening = useCallback(() => {
    if (recognitionRef.current && !isListening) {
      try {
        recognitionRef.current.start();
      } catch (error) {
        console.error("⚠️ No se pudo iniciar el reconocimiento:", error);
      }
    }
  }, [isListening]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
  }, [isListening]);

  return { isListening, startListening, stopListening };
};
