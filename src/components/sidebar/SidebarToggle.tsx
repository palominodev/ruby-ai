import { useState, useEffect } from 'react';

interface SidebarToggleProps {
  onOpen: () => void;
}

export const SidebarToggle = ({ onOpen }: SidebarToggleProps) => {
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Mínima distancia de swipe requerida (en px)
  const minSwipeDistance = 50;

  // const handleTouchStart = (e: React.TouchEvent) => {
  //   setTouchStart(e.targetTouches[0].clientX);
  //   setTouchEnd(null);
  // };

  // const handleTouchMove = (e: React.TouchEvent) => {
  //   setTouchEnd(e.targetTouches[0].clientX);
  // };

  // const handleTouchEnd = () => {
  //   if (!touchStart || !touchEnd) return;
    
  //   const distance = touchEnd - touchStart;
  //   const isRightSwipe = distance > minSwipeDistance;
    
  //   if (isRightSwipe) {
  //     onOpen();
  //   }
  // };

  // Añadir detector de eventos touch a todo el documento
  useEffect(() => {
    const handleDocumentTouchStart = (e: TouchEvent) => {
      // Solo detectar swipes que comienzan cerca del borde izquierdo (primeros 20px)
      if (e.touches[0].clientX <= 20) {
        setTouchStart(e.touches[0].clientX);
        setTouchEnd(null);
      }
    };

    const handleDocumentTouchMove = (e: TouchEvent) => {
      if (touchStart !== null) {
        setTouchEnd(e.touches[0].clientX);
      }
    };

    const handleDocumentTouchEnd = () => {
      if (!touchStart || !touchEnd) return;
      
      const distance = touchEnd - touchStart;
      const isRightSwipe = distance > minSwipeDistance;
      
      if (isRightSwipe && touchStart <= 20) {
        onOpen();
      }
      
      setTouchStart(null);
      setTouchEnd(null);
    };

    document.addEventListener('touchstart', handleDocumentTouchStart);
    document.addEventListener('touchmove', handleDocumentTouchMove);
    document.addEventListener('touchend', handleDocumentTouchEnd);

    return () => {
      document.removeEventListener('touchstart', handleDocumentTouchStart);
      document.removeEventListener('touchmove', handleDocumentTouchMove);
      document.removeEventListener('touchend', handleDocumentTouchEnd);
    };
  }, [touchStart, touchEnd, onOpen]);

  // Componente invisible que solo maneja el gesto de deslizamiento
  return (
    <div className="fixed top-0 left-0 w-5 h-full z-40" aria-label="Área para deslizar y abrir menú">
      {/* Este div invisible actúa como área de detección de gestos en el borde izquierdo */}
    </div>
  );
};