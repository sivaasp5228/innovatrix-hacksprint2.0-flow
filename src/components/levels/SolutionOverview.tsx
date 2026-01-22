import React from 'react';
import { CheckCircle2, Target, Shield, Zap, TrendingUp, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SolutionOverviewProps {
  onContinue: () => void;
}

const features = [
  {
    icon: <Target className="w-5 h-5" />,
    title: 'Reliability Score System',
    description: 'Predictive matching based on historical performance metrics to reduce assignment risks.',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: 'Execution Control',
    description: 'Agent-defined timelines with real-time milestone tracking and progress visibility.',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: 'AI-Powered Matching',
    description: 'Intelligent contractor recommendations based on skills, history, and availability.',
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
  },
  {
    icon: <CheckCircle2 className="w-5 h-5" />,
    title: 'Smart Validation',
    description: 'Automated invoice verification and milestone validation to prevent disputes.',
    color: 'text-slate-600',
    bgColor: 'bg-slate-50',
  },
];

const impacts = [
  { metric: '85%', label: 'Better Contractor Matching' },
  { metric: '92%', label: 'Execution Visibility' },
  { metric: '78%', label: 'Dispute Reduction' },
  { metric: '90%', label: 'Trust Improvement' },
];

const SolutionOverview: React.FC<SolutionOverviewProps> = ({ onContinue }) => {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-6 py-12 max-w-5xl">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-100 border border-slate-200 mb-4">
            <CheckCircle2 className="w-4 h-4 text-slate-700" />
            <span className="text-xs font-semibold text-slate-700 uppercase">Platform Overview</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3">
            ExecuteFlow Platform
          </h2>
          <p className="text-slate-600 max-w-2xl">
            A purpose-built platform for managing contractor jobs with execution assurance, not just job matching.
          </p>
        </div>

        {/* Why Better */}
        <div className="max-w-3xl mx-auto mb-12 p-6 bg-emerald-50 rounded-lg border border-emerald-200">
          <h3 className="text-xl font-bold text-slate-900 mb-3">
            Why This Approach Works
          </h3>
          <p className="text-slate-700 leading-relaxed">
            Most platforms connect people. We ensure outcomes. Our system focuses on <span className="font-semibold">execution assurance</span> through predictive matching, milestone-based tracking, and intelligent validation.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-4 bg-white border border-slate-200 rounded-lg hover:border-slate-300 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg ${feature.bgColor} flex items-center justify-center shrink-0 border border-slate-200`}>
                  <div className={feature.color}>{feature.icon}</div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-slate-900 text-sm mb-1">
                    {feature.title}
                  </h4>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Impact Metrics */}
        <div className="mb-12">
          <h3 className="text-lg font-bold text-slate-900 text-center mb-6">
            Platform Impact
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {impacts.map((item, index) => (
              <div key={index} className="p-4 bg-slate-50 rounded-lg border border-slate-200 text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">{item.metric}</div>
                <div className="text-xs text-slate-600">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Differentiators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-blue-600" />
              <h4 className="font-semibold text-slate-900 text-sm">Execution-Focused</h4>
            </div>
            <p className="text-xs text-slate-600">Accountability through measurable outcomes, not just job posting</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <h4 className="font-semibold text-slate-900 text-sm">Scalable Model</h4>
            </div>
            <p className="text-xs text-slate-600">Clear monetization strategy and proven unit economics</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-slate-600" />
              <h4 className="font-semibold text-slate-900 text-sm">Enterprise Grade</h4>
            </div>
            <p className="text-xs text-slate-600">Secure, compliant, and suitable for institutional use</p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            onClick={onContinue}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 text-base font-medium"
          >
            <span>Continue</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SolutionOverview;
