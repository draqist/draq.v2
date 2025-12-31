'use client'
import { useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

// ARTIFACTS: The visual "Easter Eggs" of your life
const artifacts = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1628616194726-2597956b6b3e?q=80&w=1000&auto=format&fit=crop", // Brickwork
    caption: "Structure in Chaos (Iranian Brick Patterns)",
    rotation: -4
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1000&auto=format&fit=crop", // Sunset/Weathering with You vibe
    caption: "The Blinding Beauty of 6 PM",
    rotation: 6
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop", // Code snippet
    caption: "Ordering the World, Line by Line",
    rotation: -2
  }
]

export default function NewHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeQuote, setActiveQuote] = useState<string | null>(null)

  useGSAP(() => {
    // 1. Reveal Text
    gsap.from('.hero-text', {
      y: 50,
      opacity: 0,
      stagger: 0.1,
      duration: 1.2,
      ease: 'power3.out'
    })

    // 2. The "Sticky" Stack Effect
    // As you scroll, the images unstack and settle
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1
      }
    })

    artifacts.forEach((_, i) => {
      tl.to(`#artifact-${i}`, {
        y: i * -40, // Subtle parallax separation
        rotation: 0, // Straighten them out slightly
        ease: 'none'
      }, 0)
    })

  }, { scope: containerRef })

  // EASTER EGG: Console Log for the curious dev
  if (typeof window !== 'undefined') {
    console.log("%c🏐 Haikyuu!!", "color: #b35438; font-size: 20px; font-weight: bold;")
    console.log("%cTalent is something you make bloom, instinct is something you polish.", "color: #555; font-style: italic;")
  }

  return (
    <section ref={containerRef} className="relative min-h-[120vh] w-full px-6 md:px-12 pt-32 grid grid-cols-1 md:grid-cols-2 gap-12">
      
      {/* LEFT: THE NARRATIVE (Fixed as you scroll initially, then moves) */}
      <div className="flex flex-col justify-start z-10">
        
        {/* The Hook */}
        <div className="overflow-hidden mb-8">
          <p className="hero-text font-space text-[#b35438] text-sm uppercase tracking-widest mb-4">
            23 Years Old // Ancient Soul
          </p>
          <h1 className="hero-text font-cabinet font-[800] text-6xl md:text-8xl text-[#2a2a2a] leading-[0.9]">
            WOUND WITH<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#b35438] to-[#d4a024]">
              WISDOM.
            </span>
          </h1>
        </div>

        {/* The Manifesto (Interactive) */}
        <div className="hero-text max-w-lg font-space text-sm md:text-base text-[#555] leading-relaxed space-y-6">
          <p>
            I carry myself as if I have lived a thousand lives. I dream of grey beards and the quiet strength of having seen the world.
          </p>
          <p>
            By day, I write code to <span className="text-[#2a2a2a] font-bold border-b border-[#b35438]">put order in the world</span>. 
            By sunset, I get hit by the blinding beauty of the sky and write poems to explain what logic cannot.
          </p>
          <p>
            I am a student of <span 
              className="cursor-help border-b border-dashed border-[#8c8c8c] hover:text-[#b35438] transition-colors"
              onMouseEnter={() => setActiveQuote("Sonnet 43: 'I love thee to the depth and breadth and height my soul can reach...'")}
              onMouseLeave={() => setActiveQuote(null)}
            >
              Structure
            </span> and <span 
              className="cursor-help border-b border-dashed border-[#8c8c8c] hover:text-[#d4a024] transition-colors"
              onMouseEnter={() => setActiveQuote("Still I Rise: 'You may write me down in history with your bitter, twisted lies...'")}
              onMouseLeave={() => setActiveQuote(null)}
            >
              Spirit
            </span>.
          </p>

          {/* Dynamic Quote Reveal Box */}
          <div className={`h-16 flex items-center transition-opacity duration-300 ${activeQuote ? 'opacity-100' : 'opacity-0'}`}>
            <p className="font-cabinet text-lg italic text-[#b35438]">
              "{activeQuote}"
            </p>
          </div>
        </div>

      </div>

      {/* RIGHT: THE STICKY VISUALS (The "Desk") */}
      <div className="relative h-[80vh] w-full hidden md:block">
        <div className="sticky top-32 w-full h-[500px] flex items-center justify-center">
          {artifacts.map((item, i) => (
            <div
              key={item.id}
              id={`artifact-${i}`}
              className="absolute w-[300px] h-[400px] bg-white p-3 shadow-2xl transform origin-bottom transition-transform hover:z-50 hover:scale-105 duration-300"
              style={{ 
                transform: `rotate(${item.rotation}deg)`,
                zIndex: i 
              }}
            >
              <div className="relative w-full h-[85%] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                <Image 
                  src={item.src} 
                  alt={item.caption} 
                  fill 
                  className="object-cover"
                />
              </div>
              <div className="mt-3 font-space text-[10px] text-[#8c8c8c] uppercase tracking-widest text-center">
                {item.caption}
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}