'use client'
import useIsomorphicLayoutEffect from '@/hooks/useIsomorphicLayoutEffect'
import gsap from 'gsap'
import { useRef } from 'react'

export default function InkCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const trailsRef = useRef<HTMLDivElement[]>([])
  
  // Create a pool of "ink drops"
  const TRAIL_COUNT = 10 

  useIsomorphicLayoutEffect(() => {
    let x = 0, y = 0
    
    const moveCursor = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
      
      // Move the main pen tip
      gsap.to(cursorRef.current, {
        x: x,
        y: y,
        duration: 0.1,
        ease: 'power2.out'
      })

      // Animate the trails (The "Fluid" effect)
      trailsRef.current.forEach((trail, i) => {
        gsap.to(trail, {
          x: x,
          y: y,
          duration: 0.1 + (i * 0.05), // Each dot is slower than the last
          ease: 'power2.out'
        })
      })
    }

    window.addEventListener('mousemove', moveCursor)
    return () => window.removeEventListener('mousemove', moveCursor)
  }, [])

  return (
    <>
      {/* The Main Pen Tip */}
      <div 
        ref={cursorRef}
        className="fixed top-0 left-0 w-3 h-3 bg-[#1a1f2c] rounded-full pointer-events-none z-[100] -translate-x-1/2 -translate-y-1/2 mix-blend-multiply"
      />
      
      {/* The Ink Trail */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => { if (el) trailsRef.current[i] = el }}
          className="fixed top-0 left-0 rounded-full bg-[#b54536] pointer-events-none z-[99] -translate-x-1/2 -translate-y-1/2 mix-blend-multiply"
          style={{
            width: `${10 - i}px`, // Gets smaller
            height: `${10 - i}px`,
            opacity: 0.4 - (i * 0.03), // Fades out
          }}
        />
      ))}
    </>
  )
}