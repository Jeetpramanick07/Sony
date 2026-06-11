import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import CanvasSequence from "@/components/CanvasSequence";
import StoryOverlay from "@/components/StoryOverlay";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-sony-blue/30">
        <Navbar />
        
        <main className="relative h-[400vh]">
          {/* Subtle Background Glows */}
          <div className="fixed inset-0 pointer-events-none z-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sony-blue/10 rounded-full blur-[128px]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00D6FF]/10 rounded-full blur-[128px]" />
          </div>

          <div className="sticky top-0 h-screen w-full overflow-hidden z-10">
            <CanvasSequence />
            <StoryOverlay />
          </div>
        </main>
      </div>
    </SmoothScroll>
  );
}
