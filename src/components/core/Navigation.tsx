'use client'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useLenis } from 'lenis/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

const navLinks = [
  { id: '01', label: 'Index', href: '/' },
  { id: '02', label: 'Works', href: '/projects' },
  { id: '03', label: 'Profile', href: '/about' },
  { id: '04', label: 'Contact', href: '/contact' },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  
  const containerRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([])
  const lenis = useLenis()
  const tl = useRef<gsap.core.Timeline | null>(null)

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  useGSAP(() => {
    gsap.set(menuRef.current, { yPercent: -100 }) // Hidden above initially

    tl.current = gsap.timeline({ paused: true })
      .to(menuRef.current, {
        yPercent: 0,
        duration: 0.8,
        ease: 'power4.inOut'
      })
      .from(linksRef.current, {
        y: 100,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power3.out'
      }, "-=0.4")
      .from('.nav-footer', {
        opacity: 0,
        y: 20,
        duration: 0.5
      }, "-=0.2")

  }, { scope: containerRef })

useEffect(() => {
    // Select both root and body for full browser coverage
    const html = document.documentElement
    const body = document.body

    if (isOpen) {
      // 1. Play the animation
      tl.current?.play()
      lenis?.stop()
      // 2. LOCK SCROLL
      html.classList.add('overflow-hidden')
      body.classList.add('overflow-hidden')
      
      // Fallback for browsers that might ignore classes
      html.style.overflow = 'hidden' 
      body.style.overflow = 'hidden'

    } else {
      // 1. Reverse animation
      tl.current?.reverse()
      lenis?.start()
      // 2. UNLOCK SCROLL
      html.classList.remove('overflow-hidden')
      body.classList.remove('overflow-hidden')
      
      html.style.overflow = ''
      body.style.overflow = ''
    }

    // SAFETY: Cleanup function
    // If the user navigates away or the component unmounts while menu is open,
    // this ensures the scrollbar comes back.
    return () => {
      html.classList.remove('overflow-hidden')
      body.classList.remove('overflow-hidden')
      html.style.overflow = ''
      body.style.overflow = ''
    }
  }, [isOpen])
  return (
    <div ref={containerRef}>
      
      {/* 1. THE TRIGGER BUTTON (Fixed Top Right) */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-8 right-8 z-100 mix-blend-difference group"
      >
        <div className="flex flex-col items-end gap-1">
          <span className="font-space text-sm text-white font-bold uppercase tracking-widest group-hover:line-through">
            {isOpen ? 'CLOSE' : 'MENU'}
          </span>
          {/* Decorative lines */}
          <div className={`h-[2px] bg-white transition-all duration-300 ${isOpen ? 'w-8 rotate-45 translate-y-1.5' : 'w-8'}`} />
          <div className={`h-[2px] bg-white transition-all duration-300 ${isOpen ? 'w-8 -rotate-45 -translate-y-1.5' : 'w-4 group-hover:w-8'}`} />
        </div>
      </button>

      {/* 2. THE MENU OVERLAY */}
      <div 
        ref={menuRef}
        className="fixed inset-0 z-90 bg-[#121212] flex flex-col justify-center px-8 md:px-24 py-12 text-[#f3f3f3]"
      >
        {/* Subtle Grain Overlay for Texture (Keeping a hint of the artsy vibe) */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />

        {/* 3. THE LINKS */}
        <nav className="relative z-10 flex flex-col gap-2 md:gap-4">
          {navLinks.map((link, index) => (
            <Link 
              key={link.id}
              href={link.href}
              ref={el => { linksRef.current[index] = el }}
              className="group flex items-baseline gap-6 md:gap-12 border-b border-[#333] hover:border-[#f3f3f3] py-4 transition-colors duration-500"
            >
              {/* The Engineer: Number */}
              <span className="font-space text-sm md:text-base text-[#555] group-hover:text-white transition-colors duration-300">
                ({link.id})
              </span>
              
              {/* The Creative: Label */}
              <span 
                className="font-cabinet text-5xl md:text-8xl lg:text-9xl uppercase leading-none transition-all duration-500 ease-out will-change-transform origin-left"
                style={{ fontWeight: 300 }} // Start Light
              >
                {/* We use a span to animate weight smoothly on hover via CSS class below */}
                <span className="group-hover:font-[900] group-hover:tracking-wide transition-all duration-500">
                  {link.label}
                </span>
              </span>

              {/* Arrow Icon that appears on hover */}
              <span className="hidden md:block opacity-0 -translate-x-10 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 text-4xl">
                ↗
              </span>
            </Link>
          ))}
        </nav>

        {/* 4. FOOTER INFO (The Modernist Grid) */}
        <div className="nav-footer absolute bottom-12 left-8 right-8 md:left-24 md:right-24 flex flex-col md:flex-row justify-between items-end font-space text-xs text-[#666] uppercase tracking-widest">
          
          <div className="flex flex-col gap-2">
            <span className="text-white">Socials</span>
            <a href="#" className="hover:text-white transition-colors">Twitter / X</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
          </div>

          <div className="flex flex-col gap-2 text-right md:text-left mt-8 md:mt-0">
            <span className="text-white">Location</span>
            <span>Lagos, Nigeria</span>
            <span>{new Date().getFullYear()} © Edition</span>
          </div>

        </div>

      </div>

    </div>
  )
}