import React from 'react';

const SelectedWork = () => {
  return (
    <div className="h-full min-h-screen flex flex-col bg-[#F3F2EE] border-r border-black/10">
        
        {/* Header Area */}
        <div className="flex-none pt-12 px-12 flex justify-between items-end mb-8">
            <div>
                 <span className="font-space text-xs font-bold uppercase tracking-widest text-gray-500 block mb-2">
                   02 — Portfolio
                </span>
                <h2 className="font-cabinet font-extrabold text-5xl md:text-7xl text-[#121212] uppercase leading-[0.9]">
                   Selected<br/>Constructs
                </h2>
            </div>
            {/* Descriptive Note */}
            <p className="hidden md:block font-space text-sm max-w-xs text-right text-[#444] border-l border-black/20 pl-4">
                "Digital environments crafted with precision, intent, and brutalist efficiency."
            </p>
        </div>

        {/* Project Grid (Offset Layout) */}
        <div className="flex-1 relative px-12 md:px-32 pb-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Project Card 01 */}
            <div className="group relative w-full h-[60vh] md:h-full bg-[#E5E4E0] overflow-hidden border border-black/5 cursor-pointer">
                {/* Image */}
                <div className="absolute inset-0 bg-gray-300">
                    <img 
                      src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop" 
                      alt="Project One"
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-in-out" 
                    />
                </div>
                
                {/* Text Overlay */}
                <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="font-space text-[10px] text-white/70 uppercase tracking-widest mb-2 block">
                        001 — Retail
                    </span>
                    <h3 className="font-cabinet text-3xl md:text-4xl text-white mb-1">
                        Luxury Fabric Store
                    </h3>
                    <p className="font-space text-xs text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        Next.js • Tailwind • Shopify
                    </p>
                </div>
            </div>

             {/* Project Card 02 (Offset) */}
            <div className="group relative w-full h-[60vh] md:h-full bg-[#E5E4E0] overflow-hidden border border-black/5 cursor-pointer md:mt-12">
                 <div className="absolute inset-0 bg-gray-300">
                      <img 
                        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
                        alt="Project Two"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-in-out" 
                      />
                 </div>
                 
                 <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="font-space text-[10px] text-white/70 uppercase tracking-widest mb-2 block">
                        002 — Finance
                    </span>
                    <h3 className="font-cabinet text-3xl md:text-4xl text-white mb-1">
                        Investment Dashboard
                    </h3>
                    <p className="font-space text-xs text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        React • TypeScript • Recharts
                    </p>
                 </div>
            </div>
        </div>
    </div>
  );
};

export default SelectedWork;