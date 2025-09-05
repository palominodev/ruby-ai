import { useEffect } from 'react'

export interface SphereConfig {
  color: string;
  size: number;
  duration: number;
  direction: 'normal' | 'reverse';
  blendMode: 'plus-lighter' | 'lighten';
}

interface EsferaProps {
  config?: SphereConfig[];
  isPulsing?: boolean;
}

const defaultConfig: SphereConfig[] = [
  { color: '#fbad04', size: 159, duration: 2.5, direction: 'normal', blendMode: 'plus-lighter' },
  { color: '#03a1d9', size: 156, duration: 5, direction: 'reverse', blendMode: 'lighten' },
  { color: '#f7036d', size: 157, duration: 7.5, direction: 'normal', blendMode: 'lighten' },
  { color: '#93ff16', size: 160, duration: 10, direction: 'reverse', blendMode: 'lighten' },
];

export const Esfera = ({ config = defaultConfig, isPulsing }: EsferaProps) => {
  useEffect(() => {
    // Añadir la animación keyframe al documento
    const styleSheet = document.createElement('style')
    styleSheet.textContent = `
      @keyframes animate {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `
    document.head.appendChild(styleSheet)
    
    return () => {
      document.head.removeChild(styleSheet)
    }
  }, [])

  return (
    <div className={`relative w-[100px] h-[100px] ${isPulsing ? 'animate-pulse' : ''}`}>
      {config.map((sphere, index) => (
        <span 
          key={index}
          className="absolute rounded-full origin-[50px] blur-[6px]"
          style={{
            animation: `animate ${sphere.duration}s linear infinite ${sphere.direction}`,
            mixBlendMode: sphere.blendMode,
            backgroundColor: sphere.color,
            height: `${sphere.size}px`,
            width: `${sphere.size}px`,
          }}
        ></span>
      ))}
    </div>
  )
}
