
import SelectedWork from '@/components/concepts/Work'
import HeroCanvas from '@/components/creative/HeroCanavs'
import Manifesto from '@/components/creative/Manifesto'
import InkCursor from '@/components/InkCursor'
import AudioDock from '@/components/new/AudioPlayer'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#f4f1ea]">
      {/* Global Elements */}
      {/* <div className="paper-texture" /> */}
      <InkCursor />
      
      {/* Content */}
      {/* <Hero /> */}
      <HeroCanvas />
      <Manifesto />
      {/* <ManifestoConcept1/>
      <ManifestoConcept2 /> */}
      {/* <ManifestoConcept3 /> */}
      {/* <WorkSection /> */}
      <AudioDock />
      <SelectedWork />
      {/* Just to show the page scroll capability for now */}
      <div className="h-[50vh] w-full" /> 
    </main>
  )
}