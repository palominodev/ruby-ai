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
  onNoMatch?: () => void; // Callback si no hay resultado a tiempo
  lang?: string;
}

export const useVoiceRecognition = ({
  onSpeechStart,
  onSpeechEnd,
  onResult,
  onNoMatch,
  lang = "es-ES",
}: UseVoiceRecognitionParams) => {
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);
  const noMatchTimeoutRef = useRef<number | null>(null);

  const stopListening = useCallback(() => {
    if (noMatchTimeoutRef.current) {
      clearTimeout(noMatchTimeoutRef.current);
      noMatchTimeoutRef.current = null;
    }
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  }, []);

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
      if (noMatchTimeoutRef.current) {
        clearTimeout(noMatchTimeoutRef.current);
        noMatchTimeoutRef.current = null;
      }
    };

    recognition.onspeechstart = () => {
      console.log("🗣️ Ha comenzado el habla.");
      onSpeechStart?.();
      
      if (noMatchTimeoutRef.current) clearTimeout(noMatchTimeoutRef.current);
      console.log("Hola")
      noMatchTimeoutRef.current = window.setTimeout(() => {
        console.log("⏰ No se obtuvo resultado en 2 segundos, deteniendo escucha.");
        stopListening();
        onNoMatch?.();
      }, 2000);
    };

    recognition.onspeechend = () => {
      console.log("🤫 El habla ha terminado.");
      onSpeechEnd?.();
    };

    recognition.onresult = (event: any) => {
      if (noMatchTimeoutRef.current) {
        clearTimeout(noMatchTimeoutRef.current);
        noMatchTimeoutRef.current = null;
        console.log("✅ Resultado obtenido a tiempo, timeout cancelado.");
      }
      
      const transcript = event.results[event.results.length - 1][0].transcript;
      if (transcript) {
        console.log("📄 Resultado obtenido:", transcript);
        onResult?.(transcript);
      }
    };

    recognition.onerror = (event: any) => {
      console.error("⚠️ Error en el reconocimiento de voz:", event.error);
      if (noMatchTimeoutRef.current) {
        clearTimeout(noMatchTimeoutRef.current);
        noMatchTimeoutRef.current = null;
      }
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      stopListening();
    };
  }, [onSpeechStart, onSpeechEnd, onResult, onNoMatch, lang, stopListening]);

  const startListening = useCallback(() => {
    if (recognitionRef.current && !isListening) {
      try {
        recognitionRef.current.start();
      } catch (error) {
        console.error("⚠️ No se pudo iniciar el reconocimiento:", error);
      }
    }
  }, [isListening]);

  return { isListening, startListening, stopListening };
};