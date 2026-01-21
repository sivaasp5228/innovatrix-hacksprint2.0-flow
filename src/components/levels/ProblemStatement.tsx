import React, { useState } from 'react';
import { AlertTriangle, Clock, FileX, Users, Eye, ArrowRight, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ProblemStatementProps {
  onContinue: () => void;
}

const problems = [
  {
    icon: <Users className="w-8 h-8" />,
    title: 'Job Portals Only Connect',
    description: 'Existing platforms only connect agents and contractors. No execution metrics or accountability after job assignment.',
    impact: 'Zero visibility into actual work progress',
    color: 'text-destructive',
    bgColor: 'bg-destructive/20',
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: 'No Milestone Enforcement',
    description: 'No structured milestones or progress tracking. Work delivery is based on trust, not verification.',
    impact: 'Delays go unnoticed until deadlines',
    color: 'text-warning',
    bgColor: 'bg-warning/20',
  },
  {
    icon: <FileX className="w-8 h-8" />,
    title: 'Payment Without Control',
    description: 'Payments released without execution validation. Manual invoice verification leads to disputes.',
    impact: 'Revenue leakage and conflicts',
    color: 'text-secondary',
    bgColor: 'bg-secondary/20',
  },
  {
    icon: <Eye className="w-8 h-8" />,
    title: 'No Execution Visibility',
    description: 'Agents can\'t predict project outcomes. Contractor selection is guesswork, not data-driven.',
    impact: 'High project failure rates',
    color: 'text-primary',
    bgColor: 'bg-primary/20',
  },
];

const painPoints = [
  { stakeholder: 'Agents', issues: ['Face delays & invoice disputes', 'No predictability in outcomes', 'Manual follow-ups consume time'] },
  { stakeholder: 'Contractors', issues: ['Lack fair differentiation', 'Price-based competition only', 'Delayed payments'] },
  { stakeholder: 'Enterprises', issues: ['High outsourcing dependency', 'Increasing project failure costs', 'Zero trust in platforms'] },
];

const ProblemStatement: React.FC<ProblemStatementProps> = ({ onContinue }) => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-destructive/5 rounded-full blur-[100px]" />
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 border border-destructive/30 mb-4">
            <AlertTriangle className="w-4 h-4 text-destructive" />
            <span className="text-sm font-semibold text-destructive uppercase tracking-wider">Level 1: The Problem</span>
          </div>
          <h2 className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Current System <span className="text-destructive">Limitations</span>
          </h2>
        </div>

        {/* Core Insight */}
        <div className="max-w-4xl mx-auto mb-16 animate-fade-in-up stagger-1 opacity-0">
          <div className="game-card p-8 text-center border-destructive/30">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-destructive/20 mb-6">
              <XCircle className="w-8 h-8 text-destructive" />
            </div>
            <h3 className="font-orbitron text-2xl md:text-3xl font-bold text-foreground mb-4">
              Core Insight
            </h3>
            <p className="text-xl md:text-2xl font-rajdhani text-muted-foreground">
              "Jobs fail not due to <span className="text-foreground font-semibold">lack of talent</span>,
              <br />
              but due to <span className="text-destructive font-bold">lack of execution control</span>."
            </p>
          </div>
        </div>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {problems.map((problem, index) => (
            <div
              key={index}
              className={`game-card p-6 cursor-pointer transition-all duration-300 animate-fade-in-up stagger-${index + 2} opacity-0 ${
                hoveredCard === index ? 'scale-[1.02] border-destructive/50' : ''
              }`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-xl ${problem.bgColor} flex items-center justify-center shrink-0`}>
                  <div className={problem.color}>{problem.icon}</div>
                </div>
                <div className="flex-1">
                  <h4 className="font-orbitron text-lg font-bold text-foreground mb-2">
                    {problem.title}
                  </h4>
                  <p className="text-muted-foreground text-sm mb-3">
                    {problem.description}
                  </p>
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${problem.bgColor}`}>
                    <AlertTriangle className={`w-3 h-3 ${problem.color}`} />
                    <span className={`text-xs font-semibold ${problem.color}`}>{problem.impact}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pain Points by Stakeholder */}
        <div className="mb-12 animate-fade-in-up stagger-6 opacity-0">
          <h3 className="font-orbitron text-xl font-bold text-foreground text-center mb-8">
            User Pain Points
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {painPoints.map((point, index) => (
              <div key={index} className="glass rounded-xl p-6">
                <h4 className="font-orbitron text-lg font-bold text-primary mb-4">
                  {point.stakeholder}
                </h4>
                <ul className="space-y-3">
                  {point.issues.map((issue, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                      <span>{issue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Why Now */}
        <div className="text-center mb-12 animate-fade-in-up stagger-6 opacity-0">
          <div className="inline-flex flex-col items-center gap-4 p-6 rounded-2xl bg-muted/30 border border-border">
            <h4 className="font-orbitron text-lg font-bold text-foreground">Why This Problem Matters Now</h4>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="px-4 py-2 rounded-lg bg-destructive/10 border border-destructive/30">
                <span className="text-sm font-medium text-destructive">High outsourcing dependency</span>
              </div>
              <div className="px-4 py-2 rounded-lg bg-warning/10 border border-warning/30">
                <span className="text-sm font-medium text-warning">Increasing failure costs</span>
              </div>
              <div className="px-4 py-2 rounded-lg bg-secondary/10 border border-secondary/30">
                <span className="text-sm font-medium text-secondary">Zero platform trust</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="hero" size="lg" onClick={onContinue} className="group">
            <span>See Our Solution</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProblemStatement;
