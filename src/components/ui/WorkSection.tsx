'use client'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const projects = [
  {
    id: '01',
    title: 'Fintech Dashboard',
    category: 'Architecture',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop&grayscale', // Replace with your image
    link: '/projects/fintech'
  },
  {
    id: '02',
    title: 'E-Commerce Core',
    category: 'Development',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2670&auto=format&fit=crop&grayscale',
    link: '/projects/ecommerce'
  },
  {
    id: '03',
    title: 'AI Chat Interface',
    category: 'Machine Learning',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2670&auto=format&fit=crop&grayscale',
    link: '/projects/ai-chat'
  },
  {
    id: '04',
    title: 'Portfolio V1',
    category: 'Design System',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2670&auto=format&fit=crop&grayscale',
    link: '/projects/portfolio'
  }
]

export default function WorkSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const cursorLabelRef = useRef<HTMLDivElement>(null)
  const cursorImageRef = useRef<HTMLDivElement>(null)
  
  // State to track active hover
  const [activeProject, setActiveProject] = useState<number | null>(null)

  useGSAP(() => {
    // 1. Mouse Move Logic for the Floating Image
    const moveCursor = (e: MouseEvent) => {
      // Move the image container
      gsap.to(cursorImageRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: 'power2.out',
      })
      // Move the "View" label (slightly faster for parallax)
      gsap.to(cursorLabelRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.4,
        ease: 'power2.out',
      })
    }
    
    window.addEventListener('mousemove', moveCursor)

    // 2. Reveal Animation for the List itself
    gsap.from('.project-item', {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      }
    })

    return () => window.removeEventListener('mousemove', moveCursor)
  }, { scope: containerRef })

  // Manage Hover State Animations
  useEffect(() => {
    if (activeProject !== null) {
      // Scale UP image when hovering a project
      gsap.to(cursorImageRef.current, { scale: 1, opacity: 1, duration: 0.4, ease: 'power2.out' })
      gsap.to(cursorLabelRef.current, { scale: 1, opacity: 1, duration: 0.4 })
    } else {
      // Scale DOWN when leaving
      gsap.to(cursorImageRef.current, { scale: 0, opacity: 0, duration: 0.4, ease: 'power2.in' })
      gsap.to(cursorLabelRef.current, { scale: 0, opacity: 0, duration: 0.4 })
    }
  }, [activeProject])

  return (
    <section ref={containerRef} className="relative w-full py-32 px-4 md:px-8">
      
      {/* FLOATING CURSOR ELEMENTS (Fixed to viewport, follows mouse) */}
      <div 
        ref={cursorImageRef}
        className="fixed top-0 left-0 w-[400px] h-[300px] pointer-events-none z-20 overflow-hidden rounded-lg opacity-0 scale-0 -translate-x-1/2 -translate-y-1/2"
      >
        {/* We map all images and only show the active one to avoid flickering src changes */}
        {projects.map((project, index) => (
          <div 
            key={project.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-300 ${activeProject === index ? 'opacity-100' : 'opacity-0'}`}
          >
            <Image 
              src={project.image} 
              alt={project.title} 
              fill 
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div 
        ref={cursorLabelRef}
        className="fixed top-0 left-0 z-30 pointer-events-none mix-blend-difference -translate-x-1/2 -translate-y-1/2 opacity-0 scale-0"
      >
         <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
            <span className="font-space text-black text-xs font-bold uppercase">View</span>
         </div>
      </div>


      {/* SECTION HEADER */}
      <div className="flex justify-between items-end mb-24 border-b border-[#ccc] pb-6">
        <h2 className="font-cabinet font-[800] text-6xl md:text-8xl uppercase text-[#121212] leading-none">
          Selected<br/>Works
        </h2>
        <span className="font-space text-xs font-bold uppercase tracking-widest text-[#555] mb-2 hidden md:block">
          (2022 — 2024)
        </span>
      </div>

      {/* THE PROJECT LIST */}
      <div className="flex flex-col">
        {projects.map((project, index) => (
          <Link 
            key={project.id}
            href={project.link}
            className="project-item group relative border-b border-[#ccc] py-12 flex flex-col md:flex-row md:items-baseline justify-between transition-colors duration-500 hover:border-[#121212]"
            onMouseEnter={() => setActiveProject(index)}
            onMouseLeave={() => setActiveProject(null)}
          >
            {/* 1. ID & Category (Technical) */}
            <div className="flex items-baseline gap-4 md:gap-12 w-1/4">
              <span className="font-space text-sm text-[#888] group-hover:text-black transition-colors">
                ({project.id})
              </span>
              <span className="font-space text-xs uppercase tracking-widest text-[#888] group-hover:text-black transition-colors">
                {project.category}
              </span>
            </div>

            {/* 2. Title (Creative) - Inflates on Hover */}
            <div className="grow md:pl-12">
              <h3 className="font-cabinet text-4xl md:text-6xl font-normal text-[#121212] uppercase transition-all duration-500 ease-out group-hover:font-extrabold group-hover:translate-x-4">
                {project.title}
              </h3>
            </div>

            {/* 3. Year (Data) */}
            <div className="text-right w-1/6 hidden md:block">
              <span className="font-space text-xs text-[#888] group-hover:text-black transition-colors">
                {project.year}
              </span>
            </div>

          </Link>
        ))}
      </div>

    </section>
  )
}