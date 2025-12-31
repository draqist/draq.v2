"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap"; // Ensure this imports from your registry
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { cn } from "@/lib/utils";

// Dummy Data - Replace with your real projects later
const projects = [
  {
    id: 1,
    title: "Blackphilz Studio",
    category: "Immersive Web",
    year: "2024",
    src: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2400&auto=format&fit=crop", 
  },
  {
    id: 2,
    title: "Draq™ Folio",
    category: "Creative Engineering",
    year: "2025",
    src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=2400&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Newshive",
    category: "News Portal",
    year: "2023",
    src: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2400&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Flix App",
    category: "Streaming UI",
    year: "2023",
    src: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2400&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Twirra",
    category: "Social Platform",
    year: "2022",
    src: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2400&auto=format&fit=crop",
  },
];

export default function WorkGallery() {
  const containerRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  
  // Refs for the floating cursor modal
  const modalContainerRef = useRef<HTMLDivElement>(null);
  const cursorLabelRef = useRef<HTMLDivElement>(null);
  
  // QuickTo for performant mouse following
  const xMoveContainer = useRef<Function | null>(null);
  const yMoveContainer = useRef<Function | null>(null);
  const xMoveLabel = useRef<Function | null>(null);
  const yMoveLabel = useRef<Function | null>(null);

  // Track active index to show correct image
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useGSAP(
    () => {
      // Setup QuickTo for smooth mouse following
      // These create optimized setter functions that we call in onMouseMove
      xMoveContainer.current = gsap.quickTo(modalContainerRef.current, "left", { duration: 0.8, ease: "power3" });
      yMoveContainer.current = gsap.quickTo(modalContainerRef.current, "top", { duration: 0.8, ease: "power3" });
      
      xMoveLabel.current = gsap.quickTo(cursorLabelRef.current, "left", { duration: 0.45, ease: "power3" });
      yMoveLabel.current = gsap.quickTo(cursorLabelRef.current, "top", { duration: 0.45, ease: "power3" });
    },
    { scope: containerRef }
  );

  // Hook into scroll velocity (Lenis) to skew the text
  useLenis(({ velocity }) => {
    // Skew the list based on scroll speed
    // Clamp the skew to avoid text becoming unreadable
    const skew = Math.max(Math.min(velocity * 0.5, 10), -10);
    
    if (listRef.current) {
        gsap.to(listRef.current, {
            skewY: skew,
            force3D: true, // Hardware acceleration
            duration: 0.1,
            ease: "none" // Direct mapping
        });
    }
  });

  const manageModal = (active: boolean, index: number, x: number, y: number) => {
    // 1. Show/Hide Modal
    if (active) {
       setActiveIndex(index);
       // Animate Scale Up
       gsap.to(modalContainerRef.current, { scale: 1, opacity: 1, duration: 0.4, ease: "power2.out" });
       gsap.to(cursorLabelRef.current, { scale: 1, opacity: 1, duration: 0.3, ease: "power2.out" });
    } else {
       // Animate Scale Down
       gsap.to(modalContainerRef.current, { scale: 0, opacity: 0, duration: 0.4, ease: "power2.out" });
       gsap.to(cursorLabelRef.current, { scale: 0, opacity: 0, duration: 0.3, ease: "power2.out" });
    }
  };

  const onMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    
    // Move the modal to cursor position
    if (xMoveContainer.current && yMoveContainer.current) {
        xMoveContainer.current(clientX);
        yMoveContainer.current(clientY);
    }
    
    // Move the "View" label (slightly faster for parallax feel)
    if (xMoveLabel.current && yMoveLabel.current) {
        xMoveLabel.current(clientX);
        yMoveLabel.current(clientY);
    }
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={onMouseMove}
      className="relative z-10 w-full min-h-screen bg-[#080808] py-32 px-4 md:px-12 flex flex-col justify-center"
    >
      <div className="border-b border-white/20 mb-10 pb-4 flex justify-between items-end">
         <h2 className="text-sm font-mono text-gray-400 uppercase tracking-widest">[ Selected Works ]</h2>
         <span className="text-xs text-gray-600">{projects.length} ITEMS</span>
      </div>

      {/* The List */}
      <div ref={listRef} className="flex flex-col w-full">
        {projects.map((project, index) => (
          <div 
            key={project.id}
            onMouseEnter={(e) => manageModal(true, index, e.clientX, e.clientY)}
            onMouseLeave={(e) => manageModal(false, index, e.clientX, e.clientY)}
            className="group relative flex items-center justify-between py-12 border-t border-white/10 hover:border-white/30 transition-colors duration-300 cursor-pointer"
          >
            {/* Title - Moves slightly right on hover */}
            <h2 className="text-4xl md:text-7xl font-black text-neutral-400 group-hover:text-white group-hover:translate-x-4 transition-all duration-500 ease-out uppercase">
              {project.title}
            </h2>
            
            {/* Meta Data - Moves slightly left on hover */}
            <div className="flex flex-col items-end gap-1 group-hover:-translate-x-4 transition-transform duration-500 ease-out">
               <span className="text-xs font-mono text-gray-500 uppercase">{project.category}</span>
               <span className="text-sm font-bold text-gray-300">{project.year}</span>
            </div>
          </div>
        ))}
        {/* Final Border */}
        <div className="w-full h-[1px] bg-white/10" />
      </div>

      {/* --- THE FLOATING PORTAL (Fixed to viewport via GSAP) --- */}
      {/* Note: 'pointer-events-none' is crucial so it doesn't block 
          the mouse from triggering the list items below it.
      */}
      <div 
        ref={modalContainerRef}
        className="fixed top-0 left-0 h-[350px] w-[280px] md:h-[450px] md:w-[400px] bg-gray-200 pointer-events-none overflow-hidden rounded-lg z-20 opacity-0 scale-0 -translate-x-1/2 -translate-y-1/2"
        style={{ perspective: "1000px" }}
      >
        {/* The Slider inside the modal to switch images */}
        <div 
            className="w-full h-full absolute top-0 left-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
            style={{ top: `${-100 * (activeIndex || 0)}%` }} // Moves strip up/down
        >
            {projects.map((project) => (
               <div key={project.id} className="h-full w-full relative flex items-center justify-center bg-[#111]">
                  <Image 
                    src={project.src}
                    alt={project.title}
                    fill
                    className="object-cover opacity-90"
                    priority={project.id < 3} // Load first few eagerly
                  />
               </div>
            ))}
        </div>
      </div>

      {/* The "VIEW" Label cursor follower */}
      <div 
         ref={cursorLabelRef}
         className="fixed top-0 left-0 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center z-30 pointer-events-none opacity-0 scale-0 -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      >
         <span className="text-xs font-bold text-white">VIEW</span>
      </div>

    </section>
  );
}