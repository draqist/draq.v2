'use client'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { useRef } from 'react'

export default function ManifestoConcept2() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    // 1. Text moves slightly slower (Depth)
    gsap.to('.bg-text', {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    })

    // 2. Anime Character moves faster (Foreground)
    gsap.to('.anime-layer', {
      yPercent: -30,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    })
    
    // 3. Pin the Poetry Card
    ScrollTrigger.create({
        trigger: '.poetry-card',
        start: 'center center',
        end: '+=800',
        pin: true
    })

  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative min-h-[200vh] overflow-hidden ">
      
      {/* LAYER 1: BACKGROUND TEXT */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <h1 className="bg-text font-cabinet font-[900] text-[25vw] text-[#e5e5e5] leading-none text-center">
          VIBRANT<br/>HEART
        </h1>
      </div>

      {/* LAYER 2: ANIME CHARACTER (Parallaxing Up) */}
      <div className="anime-layer absolute top-[30%] left-[10%] w-[40vw] h-[80vh] z-10 grayscale hover:grayscale-0 transition-all duration-500">
         <Image 
           src="https://images.unsplash.com/photo-1607604276583-eef5f0b7ac0b?q=80&w=1000&auto=format&fit=crop" // Anime Image
           alt="Vibrant Heart"
           fill
           className="object-contain"
         />
      </div>

      {/* LAYER 3: THE CONTENT FLOW */}
      <div className="relative z-20 pt-[120vh] pb-32 flex flex-col items-end px-12 md:px-32">
        
        {/* The Quote */}
        <div className="mb-32">
            <h2 className="font-cabinet text-6xl md:text-8xl font-black uppercase text-black text-right">
                Dattebayo!
            </h2>
            <p className="font-space text-sm text-right text-gray-500 mt-2">
                // UZUMAKI PHILOSOPHY
            </p>
        </div>

        {/* The Pinned Poetry Card */}
        <div className="poetry-card bg-white border border-black p-8 md:p-12 w-full md:w-[500px] shadow-[20px_20px_0px_0px_rgba(0,0,0,1)]">
            <span className="font-space text-xs font-bold bg-black text-white px-2 py-1 mb-6 inline-block">
                READING: SONNET 43
            </span>
            <p className="font-cabinet text-2xl md:text-3xl font-medium leading-relaxed">
                "I love thee with the breath, Smiles, tears, of all my life; and, if God choose, I shall but love thee better after death."
            </p>
            <div className="mt-8 flex justify-between items-end border-t border-gray-200 pt-4">
                <span className="font-space text-xs text-gray-400">E.B. BROWNING</span>
                <span className="text-2xl animate-pulse text-red-500">♥</span>
            </div>
        </div>

      </div>

    </section>
  )
}