import React from 'react';
import { ArrowRight, Zap, Shield, Target, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WelcomePageProps {
  onContinue: () => void;
}

const WelcomePage: React.FC<WelcomePageProps> = ({ onContinue }) => {
  return (
    <div className="min-h-screen bg-gradient-hero relative overflow-hidden flex items-center justify-center">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid-animated opacity-20" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] animate-pulse-slow" />
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/50 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Logo */}
        <div className="mb-8 animate-scale-in">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-primary via-secondary to-primary shadow-[0_0_60px_hsl(var(--primary)/0.5)] mb-6">
            <span className="font-orbitron text-4xl font-black text-primary-foreground">IX</span>
          </div>
        </div>

        {/* Brand Name */}
        <div className="animate-fade-in-up stagger-1 opacity-0">
          <h1 className="font-orbitron text-5xl md:text-7xl lg:text-8xl font-black text-foreground tracking-tight mb-2">
            INNOVAT<span className="text-primary neon-text">RIX</span>
          </h1>
          <div className="h-1 w-48 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
        </div>

        {/* Tagline */}
        <div className="mt-8 mb-12 animate-fade-in-up stagger-2 opacity-0">
          <p className="text-xl md:text-2xl lg:text-3xl font-rajdhani font-medium text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            "Execution is not talent-dependent.
            <br />
            <span className="text-primary font-semibold">It's system-dependent.</span>"
          </p>
        </div>

        {/* Education Tag */}
        <div className="mb-6 animate-fade-in-up stagger-3 opacity-0">
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full glass border border-secondary/30 hover-glow transition-all duration-300">
            <GraduationCap className="w-5 h-5 text-secondary" />
            <span className="font-rajdhani text-sm md:text-base font-semibold text-foreground tracking-wide">
              KPR COLLEGE OF ARTS SCIENCE AND RESEARCH
            </span>
          </div>
        </div>

        {/* Project Title */}
        <div className="mb-12 animate-fade-in-up stagger-3 opacity-0">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass border border-primary/30">
            <Zap className="w-5 h-5 text-primary" />
            <span className="font-rajdhani text-lg font-semibold text-foreground">Contractor Job & Work Order Management Platform</span>
          </div>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in-up stagger-4 opacity-0">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border">
            <Target className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Execution Control</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border">
            <Shield className="w-4 h-4 text-success" />
            <span className="text-sm font-medium text-foreground">Milestone Validation</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border">
            <Zap className="w-4 h-4 text-profit" />
            <span className="text-sm font-medium text-foreground">AI-Powered Insights</span>
          </div>
        </div>

        {/* CTA Button */}
        <div className="animate-fade-in-up stagger-5 opacity-0">
          <Button 
            variant="hero" 
            size="xl" 
            onClick={onContinue}
            className="group"
          >
            <span>Explore How It Works</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
          <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2">
            <div className="w-1.5 h-2.5 bg-primary rounded-full animate-[bounce_1s_infinite]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
