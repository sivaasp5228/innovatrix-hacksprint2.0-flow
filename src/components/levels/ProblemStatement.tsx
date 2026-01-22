import React from 'react';
import { AlertTriangle, Clock, FileX, Users, Eye, ArrowRight, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ProblemStatementProps {
  onContinue: () => void;
}

const problems = [
  {
    icon: <Users className="w-5 h-5" />,
    title: 'Limited Job Matching',
    description: 'Platforms connect people but lack execution metrics. No accountability after assignment.',
    impact: 'Zero visibility into work progress',
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: 'No Progress Tracking',
    description: 'Missing structured milestones and verification. Work relies on trust, not measurable progress.',
    impact: 'Delays discovered too late',
  },
  {
    icon: <FileX className="w-5 h-5" />,
    title: 'Payment Risks',
    description: 'Payments released without validation. Manual invoice verification causes disputes.',
    impact: 'Revenue leakage and conflicts',
  },
  {
    icon: <Eye className="w-5 h-5" />,
    title: 'Poor Predictions',
    description: 'Contractor selection is guesswork. No data-driven matching for success probability.',
    impact: 'High project failure rates',
  },
];

const painPoints = [
  { stakeholder: 'Agents', issues: ['Delays and invoice disputes', 'No outcome predictability', 'Manual follow-ups'] },
  { stakeholder: 'Contractors', issues: ['No performance differentiation', 'Price-based competition', 'Delayed payments'] },
  { stakeholder: 'Enterprises', issues: ['High outsourcing risk', 'Project failure costs', 'Platform distrust'] },
];

const ProblemStatement: React.FC<ProblemStatementProps> = ({ onContinue }) => {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-6 py-12 max-w-5xl">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-100 border border-slate-200 mb-4">
            <AlertTriangle className="w-4 h-4 text-slate-700" />
            <span className="text-xs font-semibold text-slate-700 uppercase">The Challenge</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3">
            Execution is the Missing Link
          </h2>
          <p className="text-slate-600">Why current contractor management falls short</p>
        </div>

        {/* Core Insight */}
        <div className="max-w-3xl mx-auto mb-12 p-6 bg-red-50 rounded-lg border border-red-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                The Core Problem
              </h3>
              <p className="text-slate-700">
                Job failures rarely stem from lack of talent. They result from <span className="font-semibold">lack of execution control</span> — no visibility, no milestones, no predictability.
              </p>
            </div>
          </div>
        </div>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="p-4 bg-white border border-slate-200 rounded-lg hover:border-slate-300 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center shrink-0 text-red-600">
                  {problem.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-slate-900 text-sm mb-1">
                    {problem.title}
                  </h4>
                  <p className="text-slate-600 text-xs mb-2 leading-relaxed">
                    {problem.description}
                  </p>
                  <div className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-red-50 border border-red-100">
                    <AlertTriangle className="w-3 h-3 text-red-600" />
                    <span className="text-xs text-red-700 font-medium">{problem.impact}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pain Points by Stakeholder */}
        <div className="mb-12">
          <h3 className="text-lg font-bold text-slate-900 text-center mb-6">
            Stakeholder Impact
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {painPoints.map((point, index) => (
              <div key={index} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                <h4 className="font-semibold text-slate-900 mb-3 text-sm">
                  {point.stakeholder}
                </h4>
                <ul className="space-y-2">
                  {point.issues.map((issue, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                      <AlertCircle className="w-3 h-3 text-red-500 mt-0.5 flex-shrink-0" />
                      <span>{issue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            onClick={onContinue}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 text-base font-medium"
          >
            <span>See Solution</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProblemStatement;
