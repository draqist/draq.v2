'use client'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLHeadingElement>(null)
  const shutterTopRef = useRef<HTMLDivElement>(null)
  const shutterBottomRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  
  // State to track the count just for accessibility/rendering, 
  // but we will animate the text directly with GSAP for smoother performance
  const [count, setCount] = useState(5)

  useGSAP(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        // Signal to the parent that loading is done
        onComplete() 
      }
    })

    // 1. THE COUNTDOWN SEQUENCE
    // We animate the text content of the counter
    // Note: We use 'innerText' snapping to create the hard "tick" of a film reel
    tl.to(counterRef.current, {
      innerText: 5,
      duration: 0.5,
      snap: { innerText: 1 },
      ease: 'none'
    })
    
    // Loop the count down from 5 to 1
    for (let i = 4; i >= 0; i--) {
      tl.to(counterRef.current, {
        innerText: i, // We can animate to 0 or 1. Let's go to 0 for "Action"
        duration: 0.8,
        snap: { innerText: 1 },
        ease: 'power1.inOut',
        onStart: () => {
          // Optional: Add a subtle "shake" or "flicker" on each number change
          gsap.fromTo(containerRef.current, 
            { opacity: 0.8 }, 
            { opacity: 1, duration: 0.1, ease: 'rough' }
          )
        }
      })
    }

    // Parallel Animation: The "Metadata" Progress Bar
    tl.to(progressRef.current, {
      width: '100%',
      duration: 4, // Syncs roughly with the countdown
      ease: 'power2.inOut'
    }, 0)


    // 2. THE SHUTTER OPEN (EXIT TRANSITION)
    // Once countdown finishes, the screen splits
    tl.to([shutterTopRef.current, shutterBottomRef.current], {
      height: '0%',
      duration: 1.2,
      ease: 'power3.inOut',
      stagger: 0.1,
      delay: 0.2
    })
    
    // Fade out the numbers slightly before the shutter opens
    tl.to([counterRef.current, '.meta-data'], {
      opacity: 0,
      duration: 0.5,
    }, "-=1.0")
    
    // Finally, remove the preloader from DOM (visual cleanup handled by parent, 
    // but we ensure GSAP state is clean)

  }, { scope: containerRef })

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center text-white pointer-events-none"
    >
      {/* The Shutter Curtains (Top and Bottom) */}
      <div 
        ref={shutterTopRef} 
        className="absolute top-0 left-0 w-full h-[50vh] bg-[#050505] border-b border-gray-800" 
      />
      <div 
        ref={shutterBottomRef} 
        className="absolute bottom-0 left-0 w-full h-[50vh] bg-[#050505] border-t border-gray-800" 
      />

      {/* The Content (Sits on top of shutters) */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* The "Film Reel" Number */}
        <h1 
          ref={counterRef} 
          className="font-playfair text-[12rem] md:text-[20rem] font-black leading-none opacity-90 mix-blend-difference"
        >
          5
        </h1>

        {/* The Metadata Loading Text */}
        <div className="meta-data mt-8 font-courier text-xs text-gray-500 tracking-[0.3em] flex flex-col items-center gap-2">
          <span>INITIALIZING_REEL...</span>
          
          {/* Simple Progress Line */}
          <div className="w-32 h-[1px] bg-gray-800 relative overflow-hidden">
            <div 
              ref={progressRef} 
              className="absolute top-0 left-0 h-full w-0 bg-white" 
            />
          </div>
        </div>
      </div>

    </div>
  )
}