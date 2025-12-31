'use client'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

    // 1. Reveal: The words slide up from a mask
    tl.from('.hero-word', {
      y: 150,
      skewY: 7,
      opacity: 0,
      duration: 1.5,
      stagger: 0.1
    })
    
    // 2. The Line expands
    tl.from('.divider-line', {
      scaleX: 0,
      duration: 1.2,
      ease: 'expo.inOut'
    }, "-=1.0")
    
    // 3. The Tech details fade in
    tl.from('.tech-detail', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      stagger: 0.1
    }, "-=0.5")

  }, { scope: containerRef })

  // Interaction: Hovering changes font weight
  const handleHover = (e: React.MouseEvent) => {
    // We can animate the font-weight using GSAP/variable fonts logic
    // But for simplicity here, we rely on CSS transition or simple class toggles
    // Let's try a direct GSAP set for a fluid feel if the font supports it properly in all browsers
    // or just let the CSS hover state handle the snapiness which fits modernism.
  }

  return (
    <section 
      ref={containerRef} 
      className="relative h-screen w-full flex flex-col justify-center px-6 md:px-12 lg:px-18 overflow-hidden"
    >
      
      {/* BACKGROUND DECORATION: A subtle grid or huge blurred shape */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gray-200 rounded-full blur-[100px] opacity-50 -z-10 animate-pulse" />

      {/* THE MAIN HEADLINE */}
      <div className="z-10 mix-blend-darken">
        <h1 
          ref={titleRef}
          className="font-cabinet text-[12vw] leading-[0.85] font-extrabold uppercase tracking-tight text-[#121212]"
        >
          <div className="overflow-hidden">
            <span className="hero-word block hover:text-transparent hover:bg-clip-text hover:bg-linear-to-r hover:from-black hover:to-gray-500 transition-all duration-500 cursor-default">
              Creative
            </span>
          </div>
          <div className="overflow-hidden flex items-center gap-4 md:gap-8">
            <span className="hero-word block text-gray-400">
              //
            </span>
            <span className="hero-word block">
              Engineer
            </span>
          </div>
        </h1>
      </div>

      {/* THE DIVIDER */}
      <div className="divider-line w-full h-[2px] bg-[#121212] mt-12 mb-8 origin-left" />

      {/* THE DETAILS (Using Space Mono for contrast) */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 font-(--font-space) text-xs md:text-sm tracking-widest text-[#555]">
        
        <div className="tech-detail flex flex-col">
          <span className="text-black font-bold mb-1">CURRENTLY</span>
          <span>BUILDING INTERFACES</span>
        </div>

        <div className="tech-detail flex flex-col">
          <span className="text-black font-bold mb-1">BASED IN</span>
          <span>NIGERIA</span>
        </div>

        <div className="tech-detail flex flex-col text-right">
          <span className="text-black font-bold mb-1">SCROLL</span>
          <span className="animate-bounce">↓</span>
        </div>

      </div>

    </section>
  )
}