import React from 'react';
import { ArrowRight, Zap, Shield, Target, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WelcomePageProps {
  onContinue: () => void;
}

const WelcomePage: React.FC<WelcomePageProps> = ({ onContinue }) => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="container mx-auto px-6 py-12 max-w-4xl">
        {/* Logo */}
        <div className="mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-slate-100 border border-slate-200">
            <span className="text-xl font-semibold text-slate-900">IX</span>
          </div>
        </div>

        {/* Brand Name */}
        <div className="mb-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900">
            Innovatrix
          </h1>
          <div className="h-1 w-24 bg-blue-600 mt-3" />
        </div>

        {/* Tagline */}
        <div className="mb-12">
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed">
            "Execution is not talent-dependent. It's system-dependent."
          </p>
        </div>

        {/* Institution Tag */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-slate-100 border border-slate-200">
            <GraduationCap className="w-4 h-4 text-slate-700" />
            <span className="text-sm font-medium text-slate-700">
              KPR College of Arts Science and Research
            </span>
          </div>
        </div>

        {/* Project Title */}
        <div className="mb-12 p-4 bg-slate-50 rounded-lg border border-slate-200">
          <div className="flex items-start gap-2">
            <Zap className="w-5 h-5 text-slate-700 mt-0.5 flex-shrink-0" />
            <span className="text-base font-medium text-slate-900">
              Contractor Job & Work Order Management Platform
            </span>
          </div>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap gap-3 mb-12">
          <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-slate-100 border border-slate-200">
            <Target className="w-4 h-4 text-slate-700" />
            <span className="text-sm text-slate-700">Execution Control</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-slate-100 border border-slate-200">
            <Shield className="w-4 h-4 text-slate-700" />
            <span className="text-sm text-slate-700">Milestone Tracking</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-slate-100 border border-slate-200">
            <Zap className="w-4 h-4 text-slate-700" />
            <span className="text-sm text-slate-700">AI Insights</span>
          </div>
        </div>

        {/* CTA Button */}
        <div>
          <Button 
            onClick={onContinue}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 text-base font-medium"
          >
            <span>Explore Platform</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
