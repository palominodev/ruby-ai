import { useEffect } from 'react'

export const Esfera = () => {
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
    <div className="relative w-[150px] h-[150px]">
      <span 
        className="absolute rounded-full origin-[50px] animate-[animate_2.5s_linear_infinite] mix-blend-plus-lighter blur-[6px] bg-[#fbad04] h-[159px] w-[159px]"
      ></span>
      <span 
        className="absolute rounded-full origin-[50px] animate-[animate_5s_linear_infinite_reverse] mix-blend-lighten blur-[6px] bg-[#03a1d9] h-[156px] w-[156px]"
      ></span>
      <span 
        className="absolute rounded-full origin-[50px] animate-[animate_7.5s_linear_infinite] mix-blend-lighten blur-[6px] bg-[#f7036d] h-[157px] w-[157px]"
      ></span>
      <span 
        className="absolute rounded-full origin-[50px] animate-[animate_10s_linear_infinite_reverse] mix-blend-lighten blur-[6px] bg-[#93ff16] h-[160px] w-[160px]"
      ></span>
    </div>
  )
}
