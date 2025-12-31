'use client'
import { useState } from 'react'

export default function AudioDock() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className={`fixed bottom-8 left-8 z-50 flex flex-col gap-2 transition-all ${isOpen ? 'w-64' : 'w-12'}`}>
      
      {/* The Trigger (Looks like a minimal button) */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 bg-[#121212] text-white flex items-center justify-center rounded-full shadow-xl hover:scale-110 transition-transform"
      >
        <span className="font-space text-xs">{isOpen ? '×' : '♫'}</span>
      </button>

      {/* The Player (Slides up/out) */}
      {isOpen && (
        <div className="bg-white border border-[#ccc] p-4 shadow-2xl flex flex-col gap-4 animate-in slide-in-from-bottom-4">
          <div className="flex justify-between items-center border-b border-black pb-2">
            <span className="font-cabinet font-bold text-lg">SOUNDTRACK</span>
            <span className="font-space text-[10px] text-gray-500">OFFLINE</span>
          </div>
          
          <div className="space-y-3">
            <div className="group cursor-pointer flex justify-between items-center hover:bg-gray-100 p-2">
              <span className="font-space text-xs">01. Lamiyyah</span>
              <span className="text-[10px]">PLAY</span>
            </div>
            <div className="group cursor-pointer flex justify-between items-center hover:bg-gray-100 p-2">
              <span className="font-space text-xs">02. Surah Ar-Rahman</span>
              <span className="text-[10px]">PLAY</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}