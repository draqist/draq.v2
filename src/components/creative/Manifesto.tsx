'use client'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { useRef } from 'react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Manifesto() {
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const track = trackRef.current
    const totalWidth = track!.scrollWidth
    const viewportWidth = window.innerWidth

    // 1. THE HORIZONTAL SCROLL
    // We pin the container and slide the track to the left
    gsap.to(track, {
      x: () => -(totalWidth - viewportWidth),
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        // The "end" value determines how long the scroll feels. 
        // 3000px makes it feel weighty and significant.
        end: "+=3000", 
        snap: {
            snapTo: 1 / 2, // Snap to the 3 main sections (0, 0.5, 1)
            duration: { min: 0.2, max: 0.5 },
            delay: 0.1
        }
      }
    })

    // 2. PARALLAX EFFECTS (Adding the Concept 2 depth)
    // The Anime Character moves slightly faster than the text for 3D feel
    gsap.to('.parallax-layer', {
      xPercent: 20, // Moves against the scroll direction
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=3000',
        scrub: true
      }
    })

  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden bg-[#f3f3f3]">
      
      {/* THE TRACK (Holds the 3 Panels horizontally) */}
      <div ref={trackRef} className="flex h-full w-[300vw] will-change-transform">
        
        {/* --- PANEL 1: THE ANCIENT SOUL (Structure) --- */}
        <div className="w-screen h-full flex flex-col md:flex-row border-r border-black/10 relative">
      
      {/* LEFT SIDE: Text Content */}
      <div className="w-full md:w-[55%] h-full flex flex-col justify-center px-12 md:pl-32 md:pr-16 relative">
        
        {/* Background Number */}
        <span className="absolute top-8 left-8 font-space text-[12vw] text-gray-200 leading-none -z-10 select-none">
          01
        </span>

        <div className="max-w-2xl z-10">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-black"></span>
              <span className="font-space text-xs font-bold uppercase tracking-widest text-gray-500">
                  The Paradox
              </span>
            </div>
            
            <h2 className="font-cabinet font-extrabold text-6xl md:text-7xl text-[#121212] uppercase leading-[0.9] mb-8">
              24 Years Ancient,<br/>
              <span className="text-gray-400">Ancient Soul.</span>
            </h2>

            <p className="font-space text-sm md:text-base leading-relaxed text-[#444] max-w-lg border-l-2 border-black pl-6">
              "I dream about being grey, wound with wisdom. I carry myself as one who has seen the world. By day, I seek the order of Architecture and Code."
            </p>
        </div>
      </div>

      {/* RIGHT SIDE: Architecture Image */}
      <div className="hidden md:block w-full md:w-[45%] h-full relative bg-gray-100 overflow-hidden">
        {/* Note: I added 'grayscale' to enforce the B&W look automatically */}
        <img 
          src="/images/archi.jpeg" 
          alt="Classical Architecture"
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
        />
        {/* Optional: subtle overlay to blend it if the image is too bright */}
        <div className="absolute inset-0 bg-black/5 pointer-events-none"></div> 
      </div>

    </div>


        {/* --- PANEL 2: THE VIBRANT HEART (Chaos/Anime) --- */}
        <div className="w-screen h-full flex items-center justify-center relative bg-[#121212] text-[#f3f3f3] overflow-hidden">
           
           {/* Contextual Note (Why are we seeing this?) */}
           <div className="absolute top-12 left-12 md:left-24 z-20 max-w-xs">
              <span className="font-space text-xs text-red-500 font-bold uppercase block mb-2">
                 Fig 02: Internal Energy
              </span>
              <p className="font-space text-[10px] text-gray-400 leading-normal">
                 You might ask: Why anime? It represents the relentless refusal to give up. The "Vibrant Heart" that balances my "Ancient Soul."
              </p>
           </div>

           {/* The Content */}
           <div className="relative w-full h-full flex items-center justify-center">
              
              {/* Text Layer */}
              <h2 className="parallax-layer font-cabinet font-[900] text-[15vw] leading-none text-center z-10 mix-blend-exclusion">
                 DATTE<br/>BAYO!
              </h2>

              {/* Image Layer (Parallaxing) */}
              <div className="absolute bottom-0 right-0 md:right-[15%] w-[80vh] h-[90vh] z-0 opacity-80 grayscale hover:grayscale-0 transition-all duration-700">
                 {/* Replace with your specific Anime PNG (Transparent background works best) */}
                 <Image 
                   src="https://images.unsplash.com/photo-1607604276583-eef5f0b7ac0b?q=80&w=1000&auto=format&fit=crop" 
                   alt="The Vibrant Heart"
                   fill
                   className="object-contain object-bottom"
                 />
              </div>
           </div>
        </div>


        {/* --- PANEL 3: THE SYNTHESIS (Poetry) --- */}
        <div className="w-screen h-full flex items-center bg-[#f3f3f3] relative border-l border-black/10">
           
           {/* Contextual Note */}
           <div className="absolute bottom-12 right-12 md:right-24 z-20 text-right max-w-xs">
              <span className="font-space text-xs text-black font-bold uppercase block mb-2">
                 Fig 03: The Output
              </span>
              <p className="font-space text-[10px] text-gray-500 leading-normal">
                 When the logic of code meets the chaos of life, only poetry can explain it.
              </p>
           </div>

           <div className="flex flex-col md:flex-row w-full px-12 md:px-32 items-center gap-16">
              
              {/* The "Book" or "Card" Look */}
              <div className="w-full md:w-1/2 bg-white p-8 md:p-16 shadow-2xl border border-gray-200 relative">
                 {/* Decorative Tape */}
                 <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-red-500/20 rotate-[-2deg]"></div>
                 
                 <span className="font-space text-xs text-gray-400 uppercase tracking-widest mb-8 block">
                    Reading: Sonnet 43
                 </span>
                 
                 <p className="font-cabinet text-2xl md:text-4xl font-light leading-snug text-[#121212]">
                   "I love thee to the depth and breadth and height<br/>
                   My soul can reach, when feeling out of sight<br/>
                   For the ends of being and ideal grace."
                 </p>

                 <div className="mt-8 pt-8 border-t border-gray-100 flex justify-between items-center">
                    <span className="font-space text-xs font-bold">E.B. Browning</span>
                    <span className="font-space text-xs text-gray-400 italic">Code & Verse</span>
                 </div>
              </div>

              {/* The Closing Statement */}
              <div className="w-full md:w-1/3">
                 <h3 className="font-cabinet font-[800] text-5xl uppercase mb-6">
                    Structured<br/>Emotion.
                 </h3>
                 <p className="font-space text-sm text-gray-600">
                    This is the portfolio of a Creative Engineer. I build systems that work, and I tell stories that matter.
                 </p>
              </div>

           </div>
        </div>
      </div>
    </section>
  )
}