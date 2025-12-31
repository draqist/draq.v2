'use client'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import Image from 'next/image'
import { useRef } from 'react'

export default function ManifestoConcept3() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=1500", // Length of animation
            pin: true,
            scrub: 1
        }
    })

    // Open the curtains
    tl.to('.left-curtain', { xPercent: -100 }, 0)
      .to('.right-curtain', { xPercent: 100 }, 0)
      // Scale up the poetry from behind
      .from('.hidden-poetry', { scale: 0.8, opacity: 0 }, 0)

  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-black text-white">
      
      {/* THE REVEALED CONTENT (Poetry - Bottom Layer) */}
      <div className="hidden-poetry absolute inset-0 flex flex-col items-center justify-center text-center p-8 z-0">
         <h3 className="font-cabinet text-[5vw] text-gray-500 mb-8">SONNET 43</h3>
         <p className="font-cabinet text-3xl md:text-5xl font-light leading-snug max-w-4xl">
           "I love thee to the level of every day's<br/>
           <span className="text-red-500 italic">Most quiet need</span>, by sun and candle-light."
         </p>
      </div>

      {/* CURTAIN LEFT: The "Ancient Soul" / Code */}
      <div className="left-curtain absolute top-0 left-0 w-1/2 h-full  z-10 flex items-center justify-center border-r border-black">
         <div className="p-12">
            <h2 className="font-cabinet text-6xl font-black text-black uppercase mb-4">
                Ancient<br/>Soul
            </h2>
            <code className="font-space text-xs text-gray-500 block bg-gray-200 p-4 rounded">
               const soul = new Wisdom();<br/>
               soul.age = Infinity;<br/>
               soul.heart = "Vibrant";
            </code>
         </div>
      </div>

      {/* CURTAIN RIGHT: The Anime Character */}
      <div className="right-curtain absolute top-0 right-0 w-1/2 h-full bg-black z-10 flex items-end justify-center overflow-hidden">
         <div className="relative w-full h-[80%]">
            <Image 
               src="https://images.unsplash.com/photo-1614583225154-5fcdda07019e?q=80&w=1000&auto=format&fit=crop"
               alt="Anime Character"
               fill
               className="object-cover opacity-80"
            />
            <h2 className="absolute bottom-12 left-8 font-cabinet text-6xl font-black text-white uppercase z-20">
                Datte<br/>bayo!
            </h2>
         </div>
      </div>

    </section>
  )
}