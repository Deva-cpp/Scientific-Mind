import React, { useState, useEffect } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { Play, Wind, Activity, Brain, Leaf, MapPin, Battery, ChevronRight, Info } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Mock Data
const hrvData = [
  { time: '10:00', value: 45 },
  { time: '10:05', value: 52 },
  { time: '10:10', value: 48 },
  { time: '10:15', value: 65 }, // Meditation start
  { time: '10:20', value: 72 },
  { time: '10:25', value: 68 },
  { time: '10:30', value: 75 },
];

export default function Dashboard() {
  const [hrv, setHrv] = useState(65);
  const [stress, setStress] = useState(42);
  const [state, setState] = useState("Balanced");

  // Simulate Biofeedback
  useEffect(() => {
    const interval = setInterval(() => {
      setHrv(prev => Math.min(100, Math.max(40, prev + (Math.random() - 0.5) * 5)));
      setStress(prev => Math.min(100, Math.max(10, prev + (Math.random() - 0.5) * 5)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (hrv > 70) setState("Recovery Mode");
    else if (hrv > 50) setState("Balanced");
    else setState("Elevated Stress");
  }, [hrv]);

  return (
    <div className="space-y-6 animate-in-fade pb-24">
      {/* Header */}
      <div className="flex justify-between items-end mb-2">
        <div>
          <h2 className="text-muted-foreground font-medium text-sm">Good Morning, Alex</h2>
          <h1 className="text-3xl font-display font-bold text-foreground">Your BioSync</h1>
        </div>
        <div className="flex items-center gap-2 bg-secondary/50 px-3 py-1 rounded-full text-xs font-medium text-secondary-foreground">
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          Live Sensor
        </div>
      </div>

      {/* Main Biofeedback Card */}
      <Card className="border-none shadow-xl bg-gradient-to-br from-card to-secondary/30 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Activity size={120} />
        </div>
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-8">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Current State</p>
              <div className="flex items-center gap-2">
                <span className={`text-2xl font-bold ${
                  state === "Recovery Mode" ? "text-primary" : 
                  state === "Elevated Stress" ? "text-orange-500" : "text-blue-500"
                }`}>
                  {state}
                </span>
                <Info size={16} className="text-muted-foreground/50" />
              </div>
            </div>
            <div className="w-16 h-16">
               <CircularProgressbar 
                value={hrv} 
                maxValue={100} 
                text={`${Math.round(hrv)}`}
                styles={buildStyles({
                  textSize: '28px',
                  textColor: 'hsl(var(--foreground))',
                  pathColor: 'hsl(var(--primary))',
                  trailColor: 'rgba(0,0,0,0.05)',
                  pathTransitionDuration: 0.5,
                })}
              />
              <p className="text-[10px] text-center mt-1 font-medium text-muted-foreground">HRV (ms)</p>
            </div>
          </div>

          <div className="h-32 -mx-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hrvData}>
                <defs>
                  <linearGradient id="colorHrv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" hide />
                <YAxis hide domain={['dataMin - 10', 'dataMax + 10']} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  itemStyle={{ color: 'hsl(var(--primary))' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorHrv)" 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border/50">
            <Metric item="Stress" value={`${Math.round(stress)}%`} trend="down" />
            <Metric item="RHR" value="62" unit="bpm" />
            <Metric item="Coherence" value="High" color="text-primary" />
          </div>
        </CardContent>
      </Card>

      {/* AI Recommendation */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-semibold text-lg">Recommended for You</h3>
          <span className="text-xs font-mono text-muted-foreground">AI CONFIDENCE: 94%</span>
        </div>
        
        <Card className="group overflow-hidden cursor-pointer hover:shadow-lg transition-all border-primary/20 bg-gradient-to-r from-primary/5 to-transparent">
          <CardContent className="p-0 flex h-32">
            <div className="w-1/3 relative overflow-hidden">
               <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
               <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop" className="h-full w-full object-cover" alt="Forest" />
            </div>
            <div className="flex-1 p-5 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2">
                 <div className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Protocol</div>
                 <span className="text-xs text-muted-foreground flex items-center gap-1"><MapPin size={10} /> 1.2km away</span>
              </div>
              <h4 className="font-bold text-lg leading-tight mb-1">Forest Canopy Walk</h4>
              <p className="text-sm text-muted-foreground line-clamp-1">Your HRV indicates need for green exposure.</p>
            </div>
            <div className="flex items-center px-4">
              <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-lg shadow-primary/30">
                <Play fill="currentColor" size={16} />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-4">
           <SmallCard icon={<Wind />} title="Breathing" subtitle="5 min • Resonance" />
           <SmallCard icon={<Brain />} title="Focus" subtitle="20 min • Binaural" />
        </div>
      </div>

      {/* Stats Summary */}
      <Card className="bg-card/50">
        <CardContent className="p-5">
           <h3 className="font-display font-semibold mb-4">Weekly Impact</h3>
           <div className="flex items-end justify-between gap-2 h-24">
              {[40, 65, 34, 78, 56, 90, 80].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end gap-1 group">
                   <div 
                    className="w-full bg-primary/20 rounded-t-sm transition-all duration-500 hover:bg-primary" 
                    style={{ height: `${h}%` }} 
                   />
                   <span className="text-[10px] text-center text-muted-foreground opacity-0 group-hover:opacity-100">{['M','T','W','T','F','S','S'][i]}</span>
                </div>
              ))}
           </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Metric({ item, value, unit, trend, color }: any) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{item}</span>
      <span className={`font-display font-bold text-xl ${color || "text-foreground"}`}>
        {value} <span className="text-xs font-normal text-muted-foreground">{unit}</span>
      </span>
    </div>
  );
}

function SmallCard({ icon, title, subtitle }: any) {
  return (
    <div className="bg-card border rounded-xl p-4 flex flex-col gap-3 hover:bg-muted/50 transition-colors cursor-pointer">
      <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-foreground">
        {/* @ts-ignore */}
        {React.cloneElement(icon, { size: 16 })}
      </div>
      <div>
        <h4 className="font-semibold text-sm">{title}</h4>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  );
}
