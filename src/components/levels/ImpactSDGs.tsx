import React from 'react';
import { Briefcase, Cog, Recycle, ArrowRight, CheckCircle2, Users, TrendingUp, XCircle, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ImpactSDGsProps {
  onContinue: () => void;
}

const sdgGoals = [
  {
    number: 8,
    title: 'Decent Work & Economic Growth',
    icon: <Briefcase className="w-8 h-8" />,
    description: 'Our platform advances SDG Goal 8 by formalizing informal contractor employment, ensuring fair pay, secure work conditions, and transparent execution.',
    color: '#a21942',
  },
  {
    number: 9,
    title: 'Industry, Innovation & Infrastructure',
    icon: <Cog className="w-8 h-8" />,
    description: 'Our platform strengthens industries by introducing a scalable digital infrastructure that replaces manual contractor workflows with intelligent, data-driven execution.',
    color: '#fd6925',
  },
  {
    number: 12,
    title: 'Responsible Consumption & Production',
    icon: <Recycle className="w-8 h-8" />,
    description: 'Our solution promotes responsible production by reducing rework, cost overruns, and resource waste through transparent planning and invoice validation.',
    color: '#bf8b2e',
  },
];

const agentBenefits = [
  'Faster and more reliable project completion',
  'Predictable job outcomes before assignment',
  'Significant reduction in disputes and rework',
  'Transparent execution tracking and audit trail',
  'Lower operational and administrative overhead',
];

const contractorBenefits = [
  'Fair job access based on performance, not price alone',
  'Faster and timely payments through milestone validation',
  'Clear work scope and expectations',
  'Reputation-based growth and higher-value opportunities',
  'Greater job security with clearly defined milestones',
];

const beforeAfter = [
  { before: 'Guesswork Contractor Selection', after: 'ERS™ Predictive Matching' },
  { before: 'No Execution Visibility', after: 'Real-time Milestone Tracking' },
  { before: 'Long Response Times', after: 'Instant AI-Powered Support' },
  { before: 'Manual Invoice Disputes', after: 'Intelligent Invoice Validation' },
  { before: 'Trust Based on Assumptions', after: 'Data-Driven Trust Scores' },
  { before: 'Hidden Delays & Failures', after: 'Early Failure Detection (EFE™)' },
];

const ImpactSDGs: React.FC<ImpactSDGsProps> = ({ onContinue }) => {
  return (
    <div className="min-h-screen bg-gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-success/5 rounded-full blur-[100px]" />
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 border border-success/30 mb-4">
            <TrendingUp className="w-4 h-4 text-success" />
            <span className="text-sm font-semibold text-success uppercase tracking-wider">Level 5: Impact</span>
          </div>
          <h2 className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Impact & <span className="text-gradient-success">SDG Goals</span>
          </h2>
        </div>

        {/* SDG Goals */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto">
          {sdgGoals.map((goal, index) => (
            <div
              key={goal.number}
              className={`game-card p-6 animate-fade-in-up stagger-${index + 1} opacity-0 hover-glow`}
            >
              <div 
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: `${goal.color}20` }}
              >
                <div style={{ color: goal.color }}>{goal.icon}</div>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <span 
                  className="w-8 h-8 rounded-lg flex items-center justify-center font-orbitron text-sm font-bold text-white"
                  style={{ backgroundColor: goal.color }}
                >
                  {goal.number}
                </span>
                <h4 className="font-orbitron text-sm font-bold text-foreground">{goal.title}</h4>
              </div>
              <p className="text-sm text-muted-foreground">{goal.description}</p>
            </div>
          ))}
        </div>

        {/* Before/After Visual */}
        <div className="mb-16 animate-fade-in-up stagger-4 opacity-0">
          <h3 className="font-orbitron text-xl font-bold text-foreground text-center mb-8">
            Transformation Impact
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {beforeAfter.map((item, index) => (
              <div key={index} className="glass rounded-xl p-4 group hover:border-success/50 transition-colors">
                <div className="flex items-center gap-2 text-sm text-destructive mb-2">
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span className="line-through">{item.before}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-success">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span className="font-semibold">{item.after}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits for Stakeholders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 max-w-5xl mx-auto animate-fade-in-up stagger-5 opacity-0">
          {/* Agent Benefits */}
          <div className="game-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <Building className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-orbitron text-lg font-bold text-foreground">Benefits for Agents & Enterprises</h4>
            </div>
            <ul className="space-y-3">
              {agentBenefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contractor Benefits */}
          <div className="game-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
                <Users className="w-6 h-6 text-success" />
              </div>
              <h4 className="font-orbitron text-lg font-bold text-foreground">Benefits for Contractors</h4>
            </div>
            <ul className="space-y-3">
              {contractorBenefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Research Insights */}
        <div className="max-w-4xl mx-auto mb-12 animate-fade-in-up stagger-6 opacity-0">
          <h3 className="font-orbitron text-xl font-bold text-foreground text-center mb-8">
            Research & Insights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass rounded-xl p-5 text-center">
              <div className="font-orbitron text-lg font-bold text-profit mb-1">EFE™</div>
              <div className="text-sm text-muted-foreground mb-2">Execution Failure Early-Warning</div>
              <p className="text-xs text-muted-foreground">Predicts potential job failures early using activity and behavior signals.</p>
            </div>
            <div className="glass rounded-xl p-5 text-center">
              <div className="font-orbitron text-lg font-bold text-primary mb-1">DPS™</div>
              <div className="text-sm text-muted-foreground mb-2">Dispute Probability Score</div>
              <p className="text-xs text-muted-foreground">Predicts likelihood of invoice disputes before they occur.</p>
            </div>
            <div className="glass rounded-xl p-5 text-center">
              <div className="font-orbitron text-lg font-bold text-success mb-1">MDD</div>
              <div className="text-sm text-muted-foreground mb-2">Milestone Drift Detection</div>
              <p className="text-xs text-muted-foreground">Detects early signs of execution slowdown for timely action.</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="hero" size="lg" onClick={onContinue} className="group">
            <span>Compare with Competitors</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ImpactSDGs;
