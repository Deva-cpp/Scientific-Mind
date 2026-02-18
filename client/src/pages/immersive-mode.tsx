import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { X, Volume2, Maximize, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function ImmersiveMode() {
  const [showControls, setShowControls] = useState(true);
  const [breathingPhase, setBreathingPhase] = useState('inhale');

  useEffect(() => {
    const timer = setInterval(() => {
      setBreathingPhase(prev => prev === 'inhale' ? 'exhale' : 'inhale');
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-screen w-full bg-black overflow-hidden flex items-center justify-center">
      {/* 3D Simulation Layer (CSS + Canvas placeholder) */}
      <div className="absolute inset-0 z-0">
        <ForestSimulation breathingPhase={breathingPhase} />
      </div>

      {/* UI Overlay */}
      <div className={`absolute inset-0 z-10 transition-opacity duration-500 flex flex-col justify-between p-6 ${showControls ? 'opacity-100' : 'opacity-0 hover:opacity-100'}`}>
        <div className="flex justify-between items-start">
           <Link href="/">
             <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10 rounded-full">
               <X />
             </Button>
           </Link>
           <div className="bg-black/30 backdrop-blur-md px-4 py-2 rounded-full text-white/80 text-xs font-mono border border-white/10">
             HRV: 68ms • CALM
           </div>
        </div>

        <div className="flex flex-col items-center justify-center text-center">
           <motion.div 
             animate={{ opacity: [0.5, 1, 0.5] }}
             transition={{ duration: 10, repeat: Infinity }}
             className="text-white/90 font-display font-light text-2xl tracking-widest uppercase mb-2"
           >
             {breathingPhase}
           </motion.div>
           <div className="h-1 w-20 bg-white/20 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-white/80"
                animate={{ width: breathingPhase === 'inhale' ? '100%' : '0%' }}
                transition={{ duration: 5, ease: "easeInOut" }}
              />
           </div>
        </div>

        <div className="flex justify-between items-end">
           <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10 rounded-full">
             <Volume2 />
           </Button>
           <Button variant="ghost" size="icon" onClick={() => setShowControls(!showControls)} className="text-white/70 hover:text-white hover:bg-white/10 rounded-full">
             <Maximize />
           </Button>
        </div>
      </div>
    </div>
  );
}

// A simple generative visual effect to simulate "3D Nature"
function ForestSimulation({ breathingPhase }: { breathingPhase: string }) {
  // We use multiple layers of parallax gradients to simulate depth
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#05110a]">
      {/* Sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f2e1f] to-[#05110a]" />
      
      {/* Stars/Particles */}
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

      {/* Breathing Glow */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] rounded-full bg-green-500/10 blur-[100px]"
        animate={{ scale: breathingPhase === 'inhale' ? 1.2 : 1, opacity: breathingPhase === 'inhale' ? 0.3 : 0.1 }}
        transition={{ duration: 5, ease: "easeInOut" }}
      />

      {/* Abstract Trees (CSS Triangles/Shapes) */}
      <div className="absolute bottom-0 left-0 right-0 h-3/4 flex justify-center items-end opacity-40 blur-sm scale-90 translate-y-20">
         <TreeLayer color="#0a2615" delay={0} />
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-2/3 flex justify-center items-end opacity-70 blur-[1px]">
         <TreeLayer color="#0d331c" delay={1} />
      </div>
       <div className="absolute bottom-0 left-0 right-0 h-1/2 flex justify-center items-end">
         <TreeLayer color="#124225" delay={2} />
      </div>
      
      {/* Fog */}
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent"
        animate={{ opacity: [0.5, 0.7, 0.5] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
    </div>
  );
}

function TreeLayer({ color, delay }: any) {
  return (
    <div className="w-full flex items-end justify-between px-10">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="w-32 h-64 relative"
          style={{ transformOrigin: 'bottom center' }}
          animate={{ rotate: [0, 1, 0, -1, 0] }}
          transition={{ duration: 10 + i, repeat: Infinity, ease: "easeInOut", delay: delay + i }}
        >
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[40px] border-r-[40px] border-b-[200px] border-l-transparent border-r-transparent" style={{ borderBottomColor: color }} />
           <div className="absolute bottom-32 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[30px] border-r-[30px] border-b-[150px] border-l-transparent border-r-transparent" style={{ borderBottomColor: color }} />
        </motion.div>
      ))}
    </div>
  );
}
