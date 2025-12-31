'use client'
import { useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

// Register ScrollTrigger
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

// Mock Data: Replace with your actual projects
const projects = [
  {
    id: 1,
    title: "The Silent Ledger",
    subtitle: "Fintech Dashboard",
    description: "Visualizing the invisible flow of capital.",
    tech: ["React", "D3.js", "Node.js"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop&grayscale", // Placeholder
    reelId: "REEL_01"
  },
  {
    id: 2,
    title: "Echoes of Commerce",
    subtitle: "E-Commerce Platform",
    description: "Where desire meets digital fulfillment.",
    tech: ["Next.js", "Shopify API", "WebGL"],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop&grayscale",
    reelId: "REEL_02"
  },
  {
    id: 3,
    title: "The Neural Weave",
    subtitle: "AI Chat Interface",
    description: "Teaching silicon to speak in tongues.",
    tech: ["OpenAI", "Python", "WebSocket"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop&grayscale",
    reelId: "REEL_03"
  }
]

export default function ProjectSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const projectsRef = useRef<(HTMLDivElement | null)[]>([])

  useGSAP(() => {
    // Animate each project as it enters the viewport
    projectsRef.current.forEach((project, index) => {
      if (!project) return

      gsap.fromTo(project, 
        { 
          opacity: 0, 
          y: 50,
          filter: 'blur(10px)' // Cinematic focus pull effect
        },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: project,
            start: 'top 85%', // Starts when top of project hits 85% of viewport
            toggleActions: 'play none none reverse'
          }
        }
      )
    })
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative w-full py-32 px-4 md:px-12 bg-[#050505]">
      
      {/* Section Header */}
      <div className="mb-24 pl-4 border-l border-gray-800">
        <h2 className="font-playfair text-4xl text-gray-400">The Anthology</h2>
        <p className="font-courier text-xs text-gray-600 tracking-widest mt-2">SELECTED WORKS 2023-2024</p>
      </div>

      {/* Project List */}
      <div className="flex flex-col gap-32">
        {projects.map((project, index) => (
          <div 
            key={project.id}
            ref={el => { projectsRef.current[index] = el }}
            className="group relative w-full h-[60vh] md:h-[80vh] cursor-pointer overflow-hidden border-y border-white/5"
          >
            {/* 1. The Image Layer (The Film Strip) */}
            <div className="absolute inset-0 w-full h-full overflow-hidden">
              <div className="relative w-full h-full transition-transform duration-[1.5s] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-110">
                <Image 
                  src={project.image} 
                  alt={project.title}
                  fill
                  className="object-cover transition-all duration-[1.5s] ease-in-out grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100"
                  priority={index === 0} // Load first image immediately
                />
              </div>
              
              {/* Overlay Gradient (Cinema Lighting) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-60" />
            </div>

            {/* 2. The Metadata (Top Corners) */}
            <div className="absolute top-6 left-6 md:left-10 font-courier text-xs text-gray-400 tracking-widest z-20 mix-blend-difference">
              {project.reelId}
            </div>
            <div className="absolute top-6 right-6 md:right-10 font-courier text-xs text-gray-400 tracking-widest z-20 mix-blend-difference opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              [VIEW SCRIPT]
            </div>

            {/* 3. The Content (Centered/Bottom) */}
            <div className="absolute bottom-10 left-6 md:left-10 md:bottom-20 z-20 max-w-2xl">
              
              {/* Tech Stack (The "Cast") */}
              <div className="flex gap-4 mb-4 overflow-hidden">
                {project.tech.map((tech, i) => (
                  <span 
                    key={i} 
                    className="font-courier text-xs text-red-500 tracking-widest uppercase transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500 delay-[50ms]"
                    style={{ transitionDelay: `${i * 50}ms` }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h3 className="font-playfair text-5xl md:text-7xl font-black text-white mb-2 transform origin-left transition-transform duration-700 group-hover:scale-105 group-hover:text-gray-100">
                {project.title}
              </h3>

              {/* Poetic Subtitle */}
              <p className="font-courier text-sm md:text-base text-gray-400 italic border-l-2 border-red-500 pl-4 transform opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                "{project.description}"
              </p>
            </div>

            {/* 4. Film Grain is handled globally in layout/Cinematography, 
               so it sits on top of this automatically, making the images look like film. */}
            
            {/* Optional: Letterbox Bars (Cinema Scope) */}
            <div className="absolute top-0 left-0 w-full h-[5%] bg-[#050505] z-10 transition-all duration-700 group-hover:h-0" />
            <div className="absolute bottom-0 left-0 w-full h-[5%] bg-[#050505] z-10 transition-all duration-700 group-hover:h-0" />

          </div>
        ))}
      </div>
    </section>
  )
}