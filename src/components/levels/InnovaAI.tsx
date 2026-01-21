import React, { useState, useEffect } from 'react';
import { Bot, Lightbulb, ShieldAlert, Scale, ArrowRight, MessageSquare, Sparkles, Brain, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface InnovaAIProps {
  onContinue: () => void;
}

const capabilities = [
  {
    icon: <Lightbulb className="w-8 h-8" />,
    title: 'Job Suggestions',
    subtitle: 'Skill-Based Prediction',
    description: 'Recommends relevant job opportunities based on contractor skills, past performance, and ERS™ score.',
    color: 'primary',
  },
  {
    icon: <ShieldAlert className="w-8 h-8" />,
    title: 'Payment Misuse Detection',
    subtitle: 'Fraud Prevention',
    description: 'Monitors transactions and detects suspicious payment patterns before they become disputes.',
    color: 'destructive',
  },
  {
    icon: <Scale className="w-8 h-8" />,
    title: 'Dispute Resolution',
    subtitle: 'Payment Reversal',
    description: 'Facilitates fair dispute resolution with evidence-based recommendations and automated reversals.',
    color: 'profit',
  },
];

const chatMessages = [
  { type: 'user', text: 'Find contractors for office renovation' },
  { type: 'ai', text: 'I found 12 contractors matching your requirements. Based on ERS™ scores, here are top 3 recommendations with 85%+ success probability.' },
  { type: 'user', text: 'Show me their past performance' },
  { type: 'ai', text: 'Contractor A: 94% on-time completion, 4.8★ rating, 23 similar projects. Milestone adherence: Excellent.' },
];

const InnovaAI: React.FC<InnovaAIProps> = ({ onContinue }) => {
  const [displayedMessages, setDisplayedMessages] = useState<number>(0);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (displayedMessages < chatMessages.length) {
      setIsTyping(true);
      const timer = setTimeout(() => {
        setIsTyping(false);
        setDisplayedMessages(prev => prev + 1);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [displayedMessages]);

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      primary: { bg: 'bg-primary/20', text: 'text-primary', border: 'border-primary/30' },
      destructive: { bg: 'bg-destructive/20', text: 'text-destructive', border: 'border-destructive/30' },
      profit: { bg: 'bg-profit/20', text: 'text-profit', border: 'border-profit/30' },
    };
    return colors[color] || colors.primary;
  };

  return (
    <div className="min-h-screen bg-gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[150px]" />
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/30 mb-4">
            <Bot className="w-4 h-4 text-secondary" />
            <span className="text-sm font-semibold text-secondary uppercase tracking-wider">Level 4: AI Assistant</span>
          </div>
          <h2 className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Meet <span className="text-gradient-primary">INNOVA</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your AI-powered execution assistant — Guide • Predict • Protect
          </p>
        </div>

        {/* AI Avatar */}
        <div className="flex justify-center mb-12 animate-scale-in">
          <div className="relative">
            <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-primary via-secondary to-primary flex items-center justify-center shadow-[0_0_60px_hsl(var(--primary)/0.5)] animate-glow-pulse">
              <Bot className="w-16 h-16 text-primary-foreground" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-xl bg-success flex items-center justify-center shadow-lg">
              <Brain className="w-5 h-5 text-success-foreground" />
            </div>
            {/* Orbiting particles */}
            <div className="absolute inset-0 animate-[spin_10s_linear_infinite]">
              <div className="absolute -top-2 left-1/2 w-3 h-3 rounded-full bg-primary/60" />
            </div>
            <div className="absolute inset-0 animate-[spin_8s_linear_infinite_reverse]">
              <div className="absolute top-1/2 -right-2 w-2 h-2 rounded-full bg-secondary/60" />
            </div>
          </div>
        </div>

        {/* Capabilities */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto">
          {capabilities.map((cap, index) => {
            const colors = getColorClasses(cap.color);
            return (
              <div
                key={index}
                className={`game-card p-6 text-center hover-glow transition-all duration-300 animate-fade-in-up stagger-${index + 1} opacity-0`}
              >
                <div className={`w-16 h-16 rounded-2xl ${colors.bg} flex items-center justify-center mx-auto mb-4`}>
                  <div className={colors.text}>{cap.icon}</div>
                </div>
                <h4 className="font-orbitron text-lg font-bold text-foreground mb-1">{cap.title}</h4>
                <div className={`text-xs font-semibold ${colors.text} mb-3`}>{cap.subtitle}</div>
                <p className="text-sm text-muted-foreground">{cap.description}</p>
              </div>
            );
          })}
        </div>

        {/* Interactive Chat Demo */}
        <div className="max-w-2xl mx-auto mb-12 animate-fade-in-up stagger-4 opacity-0">
          <h3 className="font-orbitron text-xl font-bold text-foreground text-center mb-6 flex items-center justify-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            Live Demo
          </h3>
          
          <div className="game-card p-6">
            <div className="space-y-4 mb-4">
              {chatMessages.slice(0, displayedMessages).map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}
                >
                  <div className={`max-w-[80%] p-3 rounded-2xl ${
                    msg.type === 'user' 
                      ? 'bg-primary text-primary-foreground rounded-br-sm' 
                      : 'bg-muted text-foreground rounded-bl-sm'
                  }`}>
                    {msg.type === 'ai' && (
                      <div className="flex items-center gap-2 mb-1">
                        <Sparkles className="w-3 h-3 text-primary" />
                        <span className="text-xs font-bold text-primary">INNOVA</span>
                      </div>
                    )}
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </div>
              ))}
              
              {isTyping && displayedMessages < chatMessages.length && (
                <div className="flex justify-start">
                  <div className="bg-muted p-3 rounded-2xl rounded-bl-sm">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Ask INNOVA anything..."
                className="flex-1 px-4 py-2 rounded-xl bg-muted border border-border text-foreground text-sm focus:outline-none focus:border-primary"
                disabled
              />
              <Button variant="default" size="sm" disabled>
                <MessageSquare className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Important Clarification */}
        <div className="max-w-2xl mx-auto mb-12 animate-fade-in-up stagger-5 opacity-0">
          <div className="glass rounded-xl p-6 border-l-4 border-primary">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-orbitron text-lg font-bold text-foreground mb-2">Human-First AI</h4>
                <p className="text-sm text-muted-foreground">
                  <span className="text-foreground font-semibold">AI assists decisions, it does not replace human control.</span> INNOVA provides recommendations, predictions, and alerts — but final decisions always remain with agents and contractors.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="hero" size="lg" onClick={onContinue} className="group">
            <span>View Impact & SDGs</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InnovaAI;
