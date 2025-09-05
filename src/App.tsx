import { useState } from 'react';
import { Esfera } from "./components/esfera/Esfera";
import { Sidebar } from "./components/sidebar/Sidebar";
import { SidebarToggle } from "./components/sidebar/SidebarToggle";
import { useVoiceRecognition } from './hook/useVoiceRecognition';

type Sphere = {
  color: string;
  size: number;
  duration: number;
  direction: 'normal' | 'reverse';
  blendMode: 'plus-lighter' | 'lighten';
};

type SphereConfig = {
  [key: string]: Sphere[];
};

// Definición de la configuración de las esferas
const sphereConfigs: SphereConfig = {
  default: [
    { color: '#fbad04', size: 159, duration: 2.5, direction: 'normal', blendMode: 'plus-lighter' },
    { color: '#03a1d9', size: 156, duration: 5, direction: 'reverse', blendMode: 'lighten' },
    { color: '#f7036d', size: 157, duration: 7.5, direction: 'normal', blendMode: 'lighten' },
    { color: '#93ff16', size: 160, duration: 10, direction: 'reverse', blendMode: 'lighten' },
  ],
  fastidiada: [
    { color: '#ff007f', size: 150, duration: 1, direction: 'normal', blendMode: 'lighten' },
    { color: '#ff0055', size: 155, duration: 1.2, direction: 'reverse', blendMode: 'lighten' },
    { color: '#e6005c', size: 160, duration: 0.8, direction: 'normal', blendMode: 'lighten' },
    { color: '#cc0052', size: 165, duration: 1.5, direction: 'reverse', blendMode: 'lighten' },
  ],
  alegria: [
    { color: '#ffff00', size: 160, duration: 1.5, direction: 'normal', blendMode: 'plus-lighter' },
    { color: '#ffdd00', size: 158, duration: 2, direction: 'reverse', blendMode: 'plus-lighter' },
    { color: '#ffcc00', size: 162, duration: 1.2, direction: 'normal', blendMode: 'plus-lighter' },
    { color: '#ffaa00', size: 165, duration: 1.8, direction: 'reverse', blendMode: 'plus-lighter' },
  ],
};


function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isPulsing, setIsPulsing] = useState(false);
  const [sphereConfig, setSphereConfig] = useState(sphereConfigs.default);
  const [emotion, setEmotion] = useState<'fastidiada' | 'alegria' | null>(null);

  // Aquí usamos el hook de voz
  const { isListening, startListening, stopListening } = useVoiceRecognition({
    onSpeechStart: () => handleIaTalk(true),
    onSpeechEnd: () => handleIaTalk(false),
    onResult: (text) => {
      console.log("🎤 Texto detectado:", text);

      // Detectar emociones simples por palabras clave
      if (text.includes("alegría")) {
        handleEmotionChange("alegria", true);
      } else if (text.includes("fastidiada")) {
        handleEmotionChange("fastidiada", true);
      }
    },
  });

  const handleOpenSidebar = () => setSidebarOpen(true);
  const handleCloseSidebar = () => setSidebarOpen(false);

  const handleIaTalk = (isTalking: boolean) => {
    setIsPulsing(isTalking);
    if (isTalking) {
      const talkingConfig = (emotion ? sphereConfigs[emotion] : sphereConfigs.default)
        .map(s => ({ ...s, duration: s.duration / 3 }));
      setSphereConfig(talkingConfig);
    } else {
      setSphereConfig(emotion ? sphereConfigs[emotion] : sphereConfigs.default);
      setEmotion(null);
    }
  };

  const handleEmotionChange = (newEmotion: 'fastidiada' | 'alegria', isActive: boolean) => {
    if (isActive) {
      setEmotion(newEmotion);
      setSphereConfig(sphereConfigs[newEmotion]);
    } else {
      setEmotion(null);
      setSphereConfig(sphereConfigs.default);
    }
  };

  return (
    <div className="relative h-screen bg-black overflow-hidden">
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={handleCloseSidebar}
        onIaTalk={handleIaTalk}
        onEmotionChange={handleEmotionChange}
        isIaTalking={isPulsing}
        currentEmotion={emotion}
      />
      
      <SidebarToggle onOpen={handleOpenSidebar} />
      
      <div className="flex flex-col justify-center items-center h-full gap-4">
        <Esfera config={sphereConfig} isPulsing={isPulsing} />

        {/* Botones de control del micrófono */}
        <div className="flex gap-50">
          <button 
            onClick={startListening} 
            disabled={isListening}
            className="px-4 py-2 bg-green-600 text-white rounded cursor-pointer"
          >
            🎤 Iniciar
          </button>
          <button 
            onClick={stopListening} 
            disabled={!isListening}
            className="px-4 py-2 bg-red-600 text-white rounded cursor-pointer"
          >
            ⏹️ Detener
          </button>
        </div>
      </div>
    </div>
  )
}

export default App