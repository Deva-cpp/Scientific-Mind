import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Play, Navigation, Info, Wind } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NatureMode() {
  const [active, setActive] = useState(false);
  
  return (
    <div className="h-screen w-full relative overflow-hidden bg-stone-100">
      {/* Map Placeholder */}
      <div className="absolute inset-0 z-0">
        <MapVisual />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      </div>

      {/* Top Bar */}
      <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-start">
        <Link href="/">
           <Button variant="outline" size="icon" className="rounded-full bg-background/80 backdrop-blur shadow-sm">
             <ArrowLeft size={20} />
           </Button>
        </Link>
        <div className="bg-background/80 backdrop-blur px-4 py-2 rounded-full shadow-sm flex items-center gap-2">
           <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
           <span className="text-xs font-medium">GPS Active • AQI 12 (Good)</span>
        </div>
      </div>

      {/* Interaction Layer */}
      <div className="absolute bottom-20 left-4 right-4 z-20">
        {!active ? (
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-card p-5 rounded-2xl shadow-xl border border-border/50"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="font-display font-bold text-xl mb-1">Washington Park</h2>
                <p className="text-muted-foreground text-sm">0.4 miles away • High nature density</p>
              </div>
              <div className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-bold">
                98% MATCH
              </div>
            </div>
            
            <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar pb-2">
              <Badge icon={<Wind size={12}/>} text="Fresh Air" />
              <Badge icon={<Info size={12}/>} text="Quiet Zone" />
              <Badge icon={<Navigation size={12}/>} text="15 min loop" />
            </div>

            <Button onClick={() => setActive(true)} className="w-full h-12 text-lg rounded-xl shadow-lg shadow-primary/20">
              Start Session <Play className="ml-2 w-4 h-4 fill-current" />
            </Button>
          </motion.div>
        ) : (
           <ActiveSession onEnd={() => setActive(false)} />
        )}
      </div>
    </div>
  );
}

function ActiveSession({ onEnd }: { onEnd: () => void }) {
  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="bg-black/80 backdrop-blur-xl text-white p-6 rounded-3xl shadow-2xl"
    >
      <div className="text-center mb-8">
        <h3 className="text-sm text-white/60 uppercase tracking-widest mb-2">Resonance Breathing</h3>
        <div className="text-5xl font-display font-light mb-1">04:32</div>
        <p className="text-white/80">Inhale for 4s... Exhale for 6s</p>
      </div>
      
      {/* Breathing Visual */}
      <div className="flex justify-center mb-8">
        <div className="h-24 w-24 rounded-full border-4 border-white/20 relative flex items-center justify-center">
           <motion.div 
             animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0.8, 0.5] }}
             transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
             className="absolute inset-0 bg-primary/50 rounded-full blur-xl"
           />
           <div className="h-2 w-2 bg-white rounded-full" />
        </div>
      </div>
      
      <Button variant="secondary" onClick={onEnd} className="w-full rounded-xl bg-white text-black hover:bg-white/90">
        End Session
      </Button>
    </motion.div>
  );
}

function Badge({ icon, text }: any) {
  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary rounded-full text-xs font-medium whitespace-nowrap">
      {icon}
      {text}
    </div>
  );
}

// Simple CSS-only map pattern
function MapVisual() {
  return (
    <div className="w-full h-full bg-[#e5e7eb] relative overflow-hidden opacity-60">
      {/* Abstract Map Roads */}
      <svg className="absolute inset-0 w-full h-full" width="100%" height="100%">
        <defs>
           <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
             <path d="M 100 0 L 0 0 0 100" fill="none" stroke="white" strokeWidth="2" />
           </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <path d="M -10 200 Q 150 150 300 300 T 600 200" fill="none" stroke="white" strokeWidth="15" />
        <path d="M 100 -10 Q 100 200 250 400 T 300 800" fill="none" stroke="white" strokeWidth="12" />
        
        {/* Green Zones */}
        <circle cx="70%" cy="40%" r="120" fill="#86efac" fillOpacity="0.5" filter="url(#blur)" />
        <circle cx="20%" cy="70%" r="80" fill="#86efac" fillOpacity="0.4" filter="url(#blur)" />
        
        <filter id="blur">
          <feGaussianBlur in="SourceGraphic" stdDeviation="20" />
        </filter>
      </svg>
      
      {/* Points of Interest */}
      <div className="absolute top-1/3 right-1/4 h-4 w-4 bg-primary rounded-full border-2 border-white shadow-md animate-bounce" />
    </div>
  );
}
