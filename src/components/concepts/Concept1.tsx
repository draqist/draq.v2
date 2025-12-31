'use client'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { useRef } from 'react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function ManifestoConcept1() {
  const containerRef = useRef<HTMLDivElement>(null)
  const sliderRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const panels = gsap.utils.toArray('.panel')
    
    // The Horizontal Scroll Logic
    gsap.to(panels, {
      xPercent: -100 * (panels.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        end: "+=3000", // Makes the scroll feel heavy/long
      }
    })

    // Parallax the Anime Character within the first panel
    gsap.to('.anime-char', {
      y: -50,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=1000',
        scrub: true
      }
    })

  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden ">
      <div ref={sliderRef} className="flex w-[300vw] h-full">
        
        {/* PANEL 1: THE ANIME INTRO */}
        <div className="panel w-screen h-full flex flex-col justify-end items-center relative border-r border-black/10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10 mix-blend-difference text-white w-full px-4">
             <h2 className="font-cabinet font-[900] text-[8vw] leading-[0.9] uppercase">
               An Ancient Soul<br/>
               <span className="font-space text-lg md:text-2xl font-bold bg-black text-white px-2">
                 Dattebayo!
               </span>
             </h2>
          </div>
          
          {/* The Character (Centered, bottom aligned) */}
          <div className="anime-char relative w-[50vh] h-[60vh] md:h-[80vh] mb-0 z-0">
             {/* Use a transparent PNG cutout for best effect */}
             <Image 
               src="https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1000&auto=format&fit=crop" // Replace with Anime PNG
               alt="Character"
               fill
               className="object-contain object-bottom"
             />
          </div>
        </div>

        {/* PANEL 2: THE POETRY (Sonnet 43) */}
        <div className="panel w-[200vw] h-full flex items-center bg-[#121212] text-[#f3f3f3]">
           <div className="flex gap-24 px-24 whitespace-nowrap">
              <h3 className="font-cabinet text-[15vw] font-bold leading-none opacity-20">
                SONNET 43
              </h3>
              <p className="font-space text-4xl md:text-6xl leading-tight self-center">
                How do I love thee? <span className="text-red-500 italic font-cabinet">Let me count the ways.</span> <br/>
                I love thee to the depth and breadth and height <br/>
                My soul can reach, when feeling out of sight...
              </p>
           </div>
        </div>

      </div>
    </section>
  )
}