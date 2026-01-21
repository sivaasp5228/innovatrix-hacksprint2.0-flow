import React, { useState } from 'react';
import { Users, Search, Play, CheckCircle, CreditCard, ArrowRight, Database, Server, Shield, Cpu, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TechnicalFlowProps {
  onContinue: () => void;
}

const flowSteps = [
  { id: 'onboard', label: 'ONBOARD', icon: <Users className="w-6 h-6" />, color: 'primary', description: 'Agent & Contractor registration with profile setup' },
  { id: 'match', label: 'MATCH', icon: <Search className="w-6 h-6" />, color: 'secondary', description: 'ERS™-based smart matching and job suggestions' },
  { id: 'execute', label: 'EXECUTE', icon: <Play className="w-6 h-6" />, color: 'success', description: 'Milestone-controlled work order execution' },
  { id: 'validate', label: 'VALIDATE', icon: <CheckCircle className="w-6 h-6" />, color: 'profit', description: 'AI-powered invoice and milestone validation' },
  { id: 'pay', label: 'PAY', icon: <CreditCard className="w-6 h-6" />, color: 'primary', description: 'Secure payment release on verification' },
];

const techStack = [
  { category: 'Frontend', tech: 'React + Tailwind', icon: '⚛️', color: 'text-primary' },
  { category: 'Backend', tech: 'Node.js + Express', icon: '🚀', color: 'text-success' },
  { category: 'Database', tech: 'Firestream (Firebase)', icon: '🔥', color: 'text-secondary' },
  { category: 'AI Chatbot', tech: 'Gemini', icon: '🤖', color: 'text-profit' },
  { category: 'Payments', tech: 'Razorpay', icon: '💳', color: 'text-primary' },
  { category: 'Cloud', tech: 'Nimbuz', icon: '☁️', color: 'text-success' },
  { category: 'Notifications', tech: 'Email', icon: '✉️', color: 'text-secondary' },
];

const coreEngines = [
  { name: 'Job & Work Order Engine', description: 'Smart job creation with scope definition' },
  { name: 'ERS Matching Engine', description: 'Contractor profile + skills matching' },
  { name: 'Milestone Control Engine', description: 'Progress tracking and enforcement' },
  { name: 'Invoice Intelligence', description: 'Automated validation and approval' },
  { name: 'Payment & Billing', description: 'Secure transactions and payouts' },
  { name: 'Analytics Engine', description: 'Insights and performance metrics' },
];

const TechnicalFlow: React.FC<TechnicalFlowProps> = ({ onContinue }) => {
  const [activeStep, setActiveStep] = useState<string | null>(null);
  const [activeTech, setActiveTech] = useState<string | null>(null);

  const getColorClass = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string; glow: string }> = {
      primary: { bg: 'bg-primary/20', text: 'text-primary', border: 'border-primary', glow: 'shadow-[0_0_20px_hsl(var(--primary)/0.5)]' },
      secondary: { bg: 'bg-secondary/20', text: 'text-secondary', border: 'border-secondary', glow: 'shadow-[0_0_20px_hsl(var(--secondary)/0.5)]' },
      success: { bg: 'bg-success/20', text: 'text-success', border: 'border-success', glow: 'shadow-[0_0_20px_hsl(var(--success)/0.5)]' },
      profit: { bg: 'bg-profit/20', text: 'text-profit', border: 'border-profit', glow: 'shadow-[0_0_20px_hsl(var(--profit)/0.5)]' },
    };
    return colors[color] || colors.primary;
  };

  return (
    <div className="min-h-screen bg-gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px]" />
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-4">
            <Cpu className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Level 3: System Architecture</span>
          </div>
          <h2 className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Technical <span className="text-gradient-primary">Flow</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            End-to-end execution control from onboarding to payment
          </p>
        </div>

        {/* Interactive Flow */}
        <div className="max-w-5xl mx-auto mb-16 animate-fade-in-up stagger-1 opacity-0">
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
            {flowSteps.map((step, index) => {
              const colors = getColorClass(step.color);
              const isActive = activeStep === step.id;
              
              return (
                <React.Fragment key={step.id}>
                  <div
                    className={`relative cursor-pointer transition-all duration-300 ${isActive ? 'scale-110' : 'hover:scale-105'}`}
                    onMouseEnter={() => setActiveStep(step.id)}
                    onMouseLeave={() => setActiveStep(null)}
                  >
                    <div className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl ${colors.bg} border-2 ${isActive ? colors.border : 'border-border'} flex flex-col items-center justify-center ${isActive ? colors.glow : ''}`}>
                      <div className={colors.text}>{step.icon}</div>
                      <span className={`font-orbitron text-xs font-bold mt-1 ${colors.text}`}>{step.label}</span>
                    </div>
                    
                    {/* Tooltip */}
                    {isActive && (
                      <div className="absolute top-full mt-3 left-1/2 -translate-x-1/2 w-48 p-3 bg-card border border-border rounded-lg shadow-xl z-10 animate-fade-in">
                        <p className="text-xs text-muted-foreground text-center">{step.description}</p>
                      </div>
                    )}
                  </div>
                  
                  {index < flowSteps.length - 1 && (
                    <ArrowRight className="w-6 h-6 text-muted-foreground hidden md:block" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
          
          {/* INNOVA AI Badge */}
          <div className="mt-8 flex justify-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-gradient-to-r from-secondary/20 to-primary/20 border border-primary/30">
              <Bot className="w-6 h-6 text-primary" />
              <div>
                <span className="font-orbitron text-lg font-bold text-foreground">INNOVA AI</span>
                <div className="flex gap-2 mt-1">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary">Guide</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-secondary/20 text-secondary">Predict</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-success/20 text-success">Protect</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-16 animate-fade-in-up stagger-2 opacity-0">
          <h3 className="font-orbitron text-xl font-bold text-foreground text-center mb-8">
            Tech Stack
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 max-w-5xl mx-auto">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className={`tech-badge flex-col gap-1 py-4 cursor-pointer transition-all duration-300 ${activeTech === tech.category ? 'border-primary shadow-[0_0_15px_hsl(var(--primary)/0.3)]' : ''}`}
                onMouseEnter={() => setActiveTech(tech.category)}
                onMouseLeave={() => setActiveTech(null)}
              >
                <span className="text-2xl">{tech.icon}</span>
                <span className={`text-xs font-bold ${tech.color}`}>{tech.category}</span>
                <span className="text-[10px] text-muted-foreground">{tech.tech}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Core Backend Systems */}
        <div className="mb-12 animate-fade-in-up stagger-3 opacity-0">
          <h3 className="font-orbitron text-xl font-bold text-foreground text-center mb-8 flex items-center justify-center gap-3">
            <Server className="w-6 h-6 text-primary" />
            Backend Core System
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {coreEngines.map((engine, index) => (
              <div key={index} className="game-card p-4 hover-glow">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                    <span className="font-orbitron text-sm font-bold text-primary">{index + 1}</span>
                  </div>
                  <div>
                    <h4 className="font-orbitron text-sm font-bold text-foreground">{engine.name}</h4>
                    <p className="text-xs text-muted-foreground">{engine.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Architecture Highlights */}
        <div className="flex justify-center gap-6 flex-wrap mb-12 animate-fade-in-up stagger-4 opacity-0">
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/30 border border-border">
            <Database className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground">API-First Architecture</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/30 border border-border">
            <Server className="w-4 h-4 text-success" />
            <span className="text-sm text-foreground">Cloud-Native</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/30 border border-border">
            <Shield className="w-4 h-4 text-secondary" />
            <span className="text-sm text-foreground">Modular Design</span>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="hero" size="lg" onClick={onContinue} className="group">
            <span>Meet INNOVA AI</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TechnicalFlow;
