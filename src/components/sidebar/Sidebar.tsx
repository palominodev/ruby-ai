import { useState, useEffect, useRef } from 'react';
import { Switch } from './Switch';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onIaTalk: (isTalking: boolean) => void;
  onEmotionChange: (emotion: 'fastidiada' | 'alegria', isActive: boolean) => void;
  isIaTalking: boolean;
  currentEmotion: 'fastidiada' | 'alegria' | null;
  isListening: boolean;
  startListening: () => void;
  stopListening: () => void;
}

export const Sidebar = ({ 
  isOpen, 
  onClose, 
  onIaTalk, 
  onEmotionChange,
  isIaTalking,
  currentEmotion,
  isListening,
  startListening,
  stopListening
}: SidebarProps) => {
  const sidebarRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
    setTouchEnd(null);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchEnd - touchStart;
    const isLeftSwipe = distance < -minSwipeDistance;
    
    if (isLeftSwipe && isOpen) {
      onClose();
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node) && isOpen) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  return (
    <div 
      className={`fixed top-0 left-0 h-full w-64 bg-gray-800 text-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      ref={sidebarRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="p-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Menú</h2>
          <button 
            onClick={onClose}
            className="text-white hover:text-gray-300 focus:outline-none"
            aria-label="Cerrar menú"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <nav>
          <ul className="space-y-4">
            <li>
              <button
                onClick={() => onIaTalk(!isIaTalking)}
                className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium ${isIaTalking ? 'bg-blue-600' : 'bg-gray-700'} hover:bg-blue-500`}
              >
                IA Habla
              </button>
            </li>

            <li className="pt-4">
              <h3 className="text-gray-400 text-sm font-semibold mb-2">Micrófono</h3>
              <div className="flex gap-2">
                <button 
                  onClick={startListening} 
                  disabled={isListening}
                  className="px-4 py-2 bg-green-600 text-white rounded cursor-pointer disabled:bg-gray-500"
                >
                  🎤 Iniciar
                </button>
                <button 
                  onClick={stopListening} 
                  disabled={!isListening}
                  className="px-4 py-2 bg-red-600 text-white rounded cursor-pointer disabled:bg-gray-500"
                >
                  ⏹️ Detener
                </button>
              </div>
            </li>
            
            <li className="pt-4">
              <h3 className="text-gray-400 text-sm font-semibold mb-2">Emociones</h3>
              <ul className="space-y-2">
                <Switch 
                  label="Fastidiada"
                  isChecked={currentEmotion === 'fastidiada'}
                  onChange={(isChecked) => onEmotionChange('fastidiada', isChecked)}
                  disabled={isIaTalking || (currentEmotion !== null && currentEmotion !== 'fastidiada')}
                />
                <Switch 
                  label="Alegría"
                  isChecked={currentEmotion === 'alegria'}
                  onChange={(isChecked) => onEmotionChange('alegria', isChecked)}
                  disabled={isIaTalking || (currentEmotion !== null && currentEmotion !== 'alegria')}
                />
              </ul>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};