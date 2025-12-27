import React from 'react';
import { Trophy, XCircle, CheckCircle2, ArrowRight, Building2, Users, Hammer, CalendarCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CompetitorAnalysisProps {
  onContinue: () => void;
}

const competitors = [
  {
    type: 'Enterprise FSM/CMMS',
    category: 'Direct Competitor',
    icon: <Building2 className="w-6 h-6" />,
    whatTheyDo: ['Strong internal workflows', 'Job assignment & tracking'],
    whereTheyFail: ['No open contractor discovery', 'No execution success prediction', 'Expensive, complex, SME-unfriendly'],
    ourAdvantage: 'We add open contractor discovery and execution prediction to rigid enterprise workflows.',
    color: 'primary',
  },
  {
    type: 'Freelancer Marketplaces',
    category: 'Direct Competitor',
    icon: <Users className="w-6 h-6" />,
    whatTheyDo: ['Job discovery & bidding', 'Agent–contractor connection'],
    whereTheyFail: ['No execution enforcement', 'No invoice or milestone validation', 'Ratings are reactive'],
    ourAdvantage: 'We ensure job completion with predictive trust, milestone control, and validated payments.',
    color: 'secondary',
  },
  {
    type: 'Construction PM Platforms',
    category: 'Indirect Competitor',
    icon: <Hammer className="w-6 h-6" />,
    whatTheyDo: ['Manage tasks & timelines', 'Track work progress'],
    whereTheyFail: ['Contractors can\'t apply or bid', 'No structured work orders', 'No accountability on invoices'],
    ourAdvantage: 'We combine contractor sourcing with milestone-locked execution and invoice accountability.',
    color: 'success',
  },
  {
    type: 'Service Booking Platforms',
    category: 'Indirect Competitor',
    icon: <CalendarCheck className="w-6 h-6" />,
    whatTheyDo: ['Quick service booking', 'Basic service management'],
    whereTheyFail: ['Not built for complex jobs', 'No approvals, work plans, invoices'],
    ourAdvantage: 'We support complex, multi-stage job lifecycles instead of one-time service bookings.',
    color: 'profit',
  },
];

const CompetitorAnalysis: React.FC<CompetitorAnalysisProps> = ({ onContinue }) => {
  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      primary: { bg: 'bg-primary/20', text: 'text-primary', border: 'border-primary/30' },
      secondary: { bg: 'bg-secondary/20', text: 'text-secondary', border: 'border-secondary/30' },
      success: { bg: 'bg-success/20', text: 'text-success', border: 'border-success/30' },
      profit: { bg: 'bg-profit/20', text: 'text-profit', border: 'border-profit/30' },
    };
    return colors[color] || colors.primary;
  };

  return (
    <div className="min-h-screen bg-gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-profit/5 rounded-full blur-[100px]" />
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-profit/10 border border-profit/30 mb-4">
            <Trophy className="w-4 h-4 text-profit" />
            <span className="text-sm font-semibold text-profit uppercase tracking-wider">Level 6: Competition</span>
          </div>
          <h2 className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Competitor <span className="text-gradient-profit">Analysis</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Others manage jobs. <span className="text-profit font-bold">We control execution.</span>
          </p>
        </div>

        {/* Competitor Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12 max-w-6xl mx-auto">
          {competitors.map((comp, index) => {
            const colors = getColorClasses(comp.color);
            return (
              <div
                key={index}
                className={`game-card p-6 animate-fade-in-up stagger-${index + 1} opacity-0`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center`}>
                      <div className={colors.text}>{comp.icon}</div>
                    </div>
                    <div>
                      <h4 className="font-orbitron text-lg font-bold text-foreground">{comp.type}</h4>
                      <span className={`text-xs font-semibold ${colors.text}`}>{comp.category}</span>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  {/* What they do */}
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground uppercase mb-2">What They Do</div>
                    <ul className="space-y-1">
                      {comp.whatTheyDo.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-3 h-3 text-muted-foreground shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Where they fail */}
                  <div>
                    <div className="text-xs font-semibold text-destructive uppercase mb-2">Where They Fail</div>
                    <ul className="space-y-1">
                      {comp.whereTheyFail.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <XCircle className="w-3 h-3 text-destructive shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                {/* Our Advantage */}
                <div className={`p-3 rounded-lg ${colors.bg} border ${colors.border}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <Trophy className={`w-4 h-4 ${colors.text}`} />
                    <span className={`text-xs font-bold ${colors.text} uppercase`}>Our Advantage</span>
                  </div>
                  <p className="text-sm text-foreground">{comp.ourAdvantage}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Key Differentiator */}
        <div className="max-w-3xl mx-auto mb-12 animate-fade-in-up stagger-5 opacity-0">
          <div className="game-card game-card-profit p-8 text-center">
            <Trophy className="w-12 h-12 text-profit mx-auto mb-4" />
            <h3 className="font-orbitron text-2xl font-bold text-foreground mb-4">
              The ExecuteFlow Difference
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-orbitron font-bold text-primary mb-1">ERS™</div>
                <p className="text-sm text-muted-foreground">Predictive contractor matching</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-orbitron font-bold text-success mb-1">100%</div>
                <p className="text-sm text-muted-foreground">Milestone-locked payments</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-orbitron font-bold text-profit mb-1">AI</div>
                <p className="text-sm text-muted-foreground">Invoice intelligence</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="hero" size="lg" onClick={onContinue} className="group">
            <span>Meet the Team</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CompetitorAnalysis;
