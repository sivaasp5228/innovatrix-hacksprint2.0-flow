import React from 'react';
import { Trophy, AlertCircle, CheckCircle2, ArrowRight, Building2, Users, Hammer, CalendarCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CompetitorAnalysisProps {
  onContinue: () => void;
}

const competitors = [
  {
    type: 'Enterprise FSM/CMMS',
    whatTheyDo: ['Strong internal workflows', 'Job assignment & tracking'],
    gap: 'Limited contractor discovery, no outcome prediction',
    advantage: 'We add open contractor discovery with outcome prediction.',
  },
  {
    type: 'Freelancer Marketplaces',
    whatTheyDo: ['Job bidding & discovery', 'Agent-contractor connection'],
    gap: 'No execution enforcement, reactive ratings only',
    advantage: 'We ensure job completion through predictive matching and milestone control.',
  },
  {
    type: 'Construction PM Platforms',
    whatTheyDo: ['Task management', 'Progress tracking'],
    gap: 'Contractors can\'t apply, no work order structure',
    advantage: 'We combine sourcing with milestone-locked execution and payments.',
  },
  {
    type: 'Service Booking Apps',
    whatTheyDo: ['Quick booking', 'Service management'],
    gap: 'Not built for complex jobs or approvals',
    advantage: 'We support multi-stage complex job lifecycles.',
  },
];

const CompetitorAnalysis: React.FC<CompetitorAnalysisProps> = ({ onContinue }) => {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-6 py-12 max-w-5xl">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-100 border border-slate-200 mb-4">
            <Trophy className="w-4 h-4 text-slate-700" />
            <span className="text-xs font-semibold text-slate-700 uppercase">Competitive Analysis</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3">
            What Sets Us Apart
          </h2>
          <p className="text-slate-600">How ExecuteFlow differs from existing platforms</p>
        </div>

        {/* Competitor Cards */}
        <div className="space-y-4 mb-12">
          {competitors.map((comp, index) => (
            <div key={index} className="p-4 bg-white border border-slate-200 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                  {index === 0 && <Building2 className="w-5 h-5 text-blue-600" />}
                  {index === 1 && <Users className="w-5 h-5 text-blue-600" />}
                  {index === 2 && <Hammer className="w-5 h-5 text-blue-600" />}
                  {index === 3 && <CalendarCheck className="w-5 h-5 text-blue-600" />}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-slate-900 mb-2 text-sm">
                    {comp.type}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div>
                      <span className="text-slate-600 font-medium">Capabilities:</span>
                      <ul className="mt-1 space-y-0.5">
                        {comp.whatTheyDo.map((item, i) => (
                          <li key={i} className="text-slate-600">• {item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="text-slate-600 font-medium">Gap:</span>
                      <p className="mt-1 text-slate-600">{comp.gap}</p>
                    </div>
                    <div>
                      <span className="text-blue-600 font-medium">Our Advantage:</span>
                      <p className="mt-1 text-slate-700">{comp.advantage}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Key Differentiators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="font-bold text-slate-900 mb-2 text-sm">Predictive Matching</div>
            <p className="text-xs text-slate-700">Data-driven contractor selection reduces project failure risk</p>
          </div>
          <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-200">
            <div className="font-bold text-slate-900 mb-2 text-sm">Milestone Control</div>
            <p className="text-xs text-slate-700">Payments locked to verified milestones, not just dates</p>
          </div>
          <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
            <div className="font-bold text-slate-900 mb-2 text-sm">Smart Validation</div>
            <p className="text-xs text-slate-700">AI-powered invoice and milestone verification eliminates disputes</p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            onClick={onContinue}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 text-base font-medium"
          >
            <span>Meet The Team</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CompetitorAnalysis;
