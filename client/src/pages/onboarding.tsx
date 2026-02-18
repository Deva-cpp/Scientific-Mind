import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Check, Heart, Wind, Activity, Trees } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-nature.png"; 

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [, setLocation] = useLocation();

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      setLocation("/");
    }
  };

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col">
      <AnimatePresence mode="wait">
        {step === 0 && <WelcomeStep key="welcome" onNext={handleNext} />}
        {step === 1 && <ConsentStep key="consent" onNext={handleNext} />}
        {step === 2 && <DeviceStep key="device" onNext={handleNext} />}
        {step === 3 && <GoalStep key="goal" onNext={handleNext} />}
      </AnimatePresence>
      
      {/* Progress Dots */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2">
        {[0, 1, 2, 3].map((i) => (
          <div 
            key={i} 
            className={`h-2 rounded-full transition-all duration-300 ${i === step ? "w-6 bg-primary" : "w-2 bg-muted-foreground/30"}`}
          />
        ))}
      </div>
    </div>
  );
}

function WelcomeStep({ onNext }: { onNext: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="relative h-full flex flex-col"
    >
      <div className="absolute inset-0 z-0">
         <img src={heroImage} alt="Nature Background" className="w-full h-full object-cover opacity-80" />
         <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>
      
      <div className="relative z-10 flex-1 flex flex-col justify-end p-8 pb-24">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Reconnect with <br />
            <span className="text-primary">Your Rhythm.</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-xs">
            A scientifically grounded preventive health system powered by nature and your own biology.
          </p>
          <Button onClick={onNext} size="lg" className="w-full h-14 text-lg rounded-xl shadow-lg">
            Begin Journey
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}

function ConsentStep({ onNext }: { onNext: () => void }) {
  return (
    <StepLayout
      title="Scientific & Secure"
      description="Your biometric data is processed locally and used exclusively to adapt your nature experience."
      onNext={onNext}
    >
      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-secondary/50 border border-secondary">
          <div className="flex gap-3 mb-2">
            <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">1</div>
            <h3 className="font-semibold">Privacy First</h3>
          </div>
          <p className="text-sm text-muted-foreground pl-9">We never sell your data. It's used only to calculate HRV and stress markers.</p>
        </div>
        <div className="p-4 rounded-xl bg-secondary/50 border border-secondary">
          <div className="flex gap-3 mb-2">
            <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">2</div>
            <h3 className="font-semibold">Research Backed</h3>
          </div>
          <p className="text-sm text-muted-foreground pl-9">Algorithms validated by psychophysiological research on nature immersion.</p>
        </div>
      </div>
    </StepLayout>
  );
}

function DeviceStep({ onNext }: { onNext: () => void }) {
  return (
    <StepLayout
      title="Connect Sensors"
      description="For real-time biofeedback, we need to read your heart rate variability (HRV)."
      onNext={onNext}
      buttonText="Simulate Connection"
    >
      <div className="grid grid-cols-2 gap-4">
        <div className="aspect-square rounded-2xl border-2 border-primary bg-primary/5 flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all hover:scale-105">
          <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mb-3 text-primary">
            <Heart size={24} />
          </div>
          <span className="font-medium text-primary">Camera PPG</span>
          <span className="text-xs text-muted-foreground mt-1">Ready</span>
        </div>
        <div className="aspect-square rounded-2xl border-2 border-transparent bg-secondary/30 flex flex-col items-center justify-center p-4 text-center opacity-60">
          <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center mb-3 text-muted-foreground">
            <Activity size={24} />
          </div>
          <span className="font-medium">Smart Watch</span>
          <span className="text-xs text-muted-foreground mt-1">Scanning...</span>
        </div>
      </div>
      <div className="mt-8 p-4 bg-muted/30 rounded-lg text-center">
        <p className="text-sm text-muted-foreground animate-pulse">Detecting baseline HRV...</p>
      </div>
    </StepLayout>
  );
}

function GoalStep({ onNext }: { onNext: () => void }) {
  const [selected, setSelected] = useState<string | null>(null);
  
  return (
    <StepLayout
      title="Your Focus"
      description="What is your primary goal for using BioSync today?"
      onNext={onNext}
      isNextDisabled={!selected}
    >
      <div className="space-y-3">
        {[
          { id: 'stress', label: 'Stress Reduction', icon: <Wind /> },
          { id: 'focus', label: 'Deep Focus', icon: <Activity /> },
          { id: 'nature', label: 'Nature Connection', icon: <Trees /> },
          { id: 'recovery', label: 'Burnout Recovery', icon: <Heart /> },
        ].map((goal) => (
          <button
            key={goal.id}
            onClick={() => setSelected(goal.id)}
            className={`w-full p-4 rounded-xl border flex items-center gap-4 transition-all ${
              selected === goal.id 
                ? "border-primary bg-primary/10 text-primary" 
                : "border-border bg-card hover:bg-muted"
            }`}
          >
            <div className={`p-2 rounded-full ${selected === goal.id ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}>
              {/* @ts-ignore */}
              {React.cloneElement(goal.icon as React.ReactElement, { size: 18 })}
            </div>
            <span className="font-medium text-lg">{goal.label}</span>
            {selected === goal.id && <Check className="ml-auto" size={20} />}
          </button>
        ))}
      </div>
    </StepLayout>
  );
}

function StepLayout({ title, description, children, onNext, buttonText = "Continue", isNextDisabled = false }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full p-8 pt-16 pb-24 max-w-md mx-auto w-full"
    >
      <h2 className="text-3xl font-display font-bold mb-3">{title}</h2>
      <p className="text-muted-foreground mb-8 text-lg leading-relaxed">{description}</p>
      
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {children}
      </div>
      
      <div className="mt-auto pt-6">
        <Button 
          onClick={onNext} 
          disabled={isNextDisabled}
          size="lg" 
          className="w-full h-14 text-lg rounded-xl shadow-md group"
        >
          {buttonText}
          <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </motion.div>
  );
}
