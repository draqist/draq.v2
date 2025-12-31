'use client'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'

export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    // 1. Reveal the Big Text (Staggered from bottom)
    tl.from('.hero-line', {
      yPercent: 100, // Slide up from own height
      opacity: 0,
      duration: 1.5,
      stagger: 0.15,
      ease: 'expo.out' // Dramatic, sharp entry
    })

    // 2. Reveal the Sub-details (The "Engineering Experiences" part)
    tl.from('.hero-sub', {
      opacity: 0,
      y: 20,
      duration: 1,
      delay: 0.2
    }, "-=1.0")

  }, { scope: containerRef })

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-screen w-full flex flex-col justify-between pt-32 pb-12 px-4 md:px-8 overflow-hidden"
    >
      <div className='blueprint-grid' />
      {/* BACKGROUND ACCENT (Optional: Keeps it from feeling empty) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-gray-200 rounded-full blur-[120px] opacity-40 -z-10 pointer-events-none" />

      {/* THE WALL OF TEXT */}
      <div className="flex flex-col justify-center grow z-10 mix-blend-darken leading-[0.85] tracking-tight">
        
        {/* ROW 1: CREATIVE */}
        <div className="overflow-hidden">
          <h1 className="hero-line font-cabinet font-extrabold text-[15vw] uppercase text-[#121212] w-full text-left">
            Creative
          </h1>
        </div>

        {/* ROW 2: THE BRIDGE (The "Engineering Experiences" text) */}
        {/* We place this strategically between the massive words to create density */}
        <div className="hero-sub flex justify-end items-center gap-4 pr-2 md:pr-4 my-2 md:my-0">
          <div className="h-[1px] w-12 md:w-32 bg-[#121212]" />
          <p className="font-space text-xs md:text-lg font-bold uppercase text-[#121212] tracking-widest">
            Engineering Experiences
          </p>
        </div>

        {/* ROW 3: ENGINEER */}
        <div className="overflow-hidden flex justify-end">
          <h1 className="hero-line font-cabinet font-extrabold text-[15vw] uppercase text-[#121212] text-right">
            Engineer
          </h1>
        </div>

      </div>

      {/* FOOTER METADATA (Balancing the weight) */}
      <div className="hero-sub flex justify-between items-end font-space text-xs text-[#555] uppercase tracking-widest border-t border-[#ccc] pt-6 mt-12">
        
        <div className="hidden md:block">
          <span className="block text-black font-bold">Role</span>
          <span>Full Stack Developer</span>
        </div>

        <div className="text-right md:text-left">
          <span className="block text-black font-bold">Based In</span>
          <span>Lagos, NG</span>
        </div>

        <div className="text-right">
          <span className="block text-black font-bold">Status</span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"/>
            Available
          </span>
        </div>

      </div>

    </section>
  )
}