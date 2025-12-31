
import HeroCanvas from '@/components/creative/HeroCanavs'
import InkCursor from '@/components/InkCursor'
import WorkSection from '@/components/ui/WorkSection'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#f4f1ea]">
      {/* Global Elements */}
      {/* <div className="paper-texture" /> */}
      <InkCursor />
      
      {/* Content */}
      {/* <Hero /> */}
      <HeroCanvas />
      <WorkSection />
      
      {/* Just to show the page scroll capability for now */}
      <div className="h-[50vh] w-full" /> 
    </main>
  )
}