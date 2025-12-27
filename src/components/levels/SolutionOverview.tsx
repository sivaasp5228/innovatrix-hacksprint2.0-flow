import React from 'react';
import { CheckCircle2, Target, Shield, Zap, TrendingUp, ArrowRight, Star, FileCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SolutionOverviewProps {
  onContinue: () => void;
}

const features = [
  {
    icon: <Target className="w-6 h-6" />,
    title: 'Execution Readiness Score (ERS™)',
    description: 'Predicts contractor reliability before assignment. Solves poor contractor selection by predicting success probability.',
    color: 'text-primary',
    bgColor: 'bg-primary/20',
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Agent-Controlled Execution Timeline',
    description: 'Agent defines and controls the full job timeline, not just start and end dates. Eliminates execution ambiguity through milestone control.',
    color: 'text-success',
    bgColor: 'bg-success/20',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'AI-Augmented Employment Engine',
    description: 'AI supports humans, not replaces them. Prevents invoice disputes via pre-validation rules.',
    color: 'text-secondary',
    bgColor: 'bg-secondary/20',
  },
  {
    icon: <FileCheck className="w-6 h-6" />,
    title: 'Invoice Intelligence',
    description: 'Automated invoice validation reduces manual follow-ups. Builds trust through transparent performance data.',
    color: 'text-profit',
    bgColor: 'bg-profit/20',
  },
];

const comparisons = [
  {
    before: 'Guesswork Contractor Selection',
    after: 'ERS™ Predictive Matching',
    improvement: '85%',
  },
  {
    before: 'No Execution Visibility',
    after: 'Real-time Milestone Tracking',
    improvement: '92%',
  },
  {
    before: 'Manual Invoice Disputes',
    after: 'Intelligent Validation',
    improvement: '78%',
  },
  {
    before: 'Trust Based on Assumptions',
    after: 'Data-Driven Trust Scores',
    improvement: '90%',
  },
];

const SolutionOverview: React.FC<SolutionOverviewProps> = ({ onContinue }) => {
  return (
    <div className="min-h-screen bg-gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-success/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[80px]" />
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 border border-success/30 mb-4">
            <CheckCircle2 className="w-4 h-4 text-success" />
            <span className="text-sm font-semibold text-success uppercase tracking-wider">Level 2: Our Solution</span>
          </div>
          <h2 className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            <span className="text-gradient-success">ExecuteFlow</span> Platform
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A smart contractor job & work-order management platform built to ensure
            <span className="text-success font-semibold"> execution assurance</span>, not just job matching.
          </p>
        </div>

        {/* Why Better */}
        <div className="max-w-4xl mx-auto mb-16 animate-fade-in-up stagger-1 opacity-0">
          <div className="game-card game-card-success p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-success/20 mb-6">
              <Star className="w-8 h-8 text-success" />
            </div>
            <h3 className="font-orbitron text-xl md:text-2xl font-bold text-foreground mb-4">
              Why Our Solution Is Better
            </h3>
            <p className="text-lg font-rajdhani text-muted-foreground">
              Existing platforms only <span className="text-muted-foreground">connect people</span> —
              <br />
              <span className="text-success font-bold text-xl">ExecuteFlow ensures outcomes.</span>
            </p>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`game-card p-6 hover-glow transition-all duration-300 animate-fade-in-up stagger-${index + 2} opacity-0`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-xl ${feature.bgColor} flex items-center justify-center shrink-0`}>
                  <div className={feature.color}>{feature.icon}</div>
                </div>
                <div className="flex-1">
                  <h4 className="font-orbitron text-lg font-bold text-foreground mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Before/After Comparison */}
        <div className="mb-12 animate-fade-in-up stagger-6 opacity-0">
          <h3 className="font-orbitron text-xl font-bold text-foreground text-center mb-8">
            Transformation Impact
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {comparisons.map((item, index) => (
              <div key={index} className="glass rounded-xl p-5 text-center group hover:border-success/50 transition-colors">
                <div className="text-sm text-destructive line-through mb-2">{item.before}</div>
                <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-2">
                  <ArrowRight className="w-4 h-4 text-success rotate-90" />
                </div>
                <div className="text-sm text-success font-semibold mb-3">{item.after}</div>
                <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-success/10">
                  <TrendingUp className="w-3 h-3 text-success" />
                  <span className="text-xs font-bold text-success">{item.improvement} reduction</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Differentiators */}
        <div className="max-w-3xl mx-auto mb-12 animate-fade-in-up stagger-6 opacity-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mx-auto mb-3">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-orbitron text-sm font-bold text-foreground mb-1">Execution Focus</h4>
              <p className="text-xs text-muted-foreground">Accountability, not just UI or bidding</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-profit/20 flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-6 h-6 text-profit" />
              </div>
              <h4 className="font-orbitron text-sm font-bold text-foreground mb-1">Business Ready</h4>
              <p className="text-xs text-muted-foreground">Clear monetization & scalability</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-success" />
              </div>
              <h4 className="font-orbitron text-sm font-bold text-foreground mb-1">Enterprise Grade</h4>
              <p className="text-xs text-muted-foreground">Suitable for government usage</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="hero" size="lg" onClick={onContinue} className="group">
            <span>View Technical Flow</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SolutionOverview;
