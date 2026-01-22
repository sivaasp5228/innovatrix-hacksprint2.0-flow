import React from 'react';
import { Users, Code, Lightbulb, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TeamPageProps {
  onRestart: () => void;
}

const teamMembers = [
  {
    name: 'Sivaa S P',
    role: 'Team Leader & Product Lead',
    icon: <Users className="w-5 h-5" />,
    description: 'Team leadership and product strategy',
  },
  {
    name: 'Rithanyaa R',
    role: 'Frontend Developer',
    icon: <Code className="w-5 h-5" />,
    description: 'User interface development',
  },
  {
    name: 'Pritesh R S',
    role: 'Backend Developer',
    icon: <Code className="w-5 h-5" />,
    description: 'System architecture and APIs',
  },
  {
    name: 'Shruthi Durga C',
    role: 'QA & Testing',
    icon: <Lightbulb className="w-5 h-5" />,
    description: 'Quality assurance',
  },
  {
    name: 'Diya Mathan',
    role: 'Presentation Lead',
    icon: <Users className="w-5 h-5" />,
    description: 'Communications and stakeholder engagement',
  },
  {
    name: 'Angu Sakthi',
    role: 'AI & Research',
    icon: <BarChart3 className="w-5 h-5" />,
    description: 'Research and innovation',
  },
];

const TeamPage: React.FC<TeamPageProps> = ({ onRestart }) => {

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-6 py-12 max-w-5xl">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-100 border border-slate-200 mb-4">
            <Users className="w-4 h-4 text-slate-700" />
            <span className="text-xs font-semibold text-slate-700 uppercase">Team</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            The Team
          </h2>
          <p className="text-slate-600 max-w-2xl">
            Industry-focused innovators from KPR College of Arts & Science, Coimbatore
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="p-4 bg-white border border-slate-200 rounded-lg hover:border-slate-300 transition-colors"
            >
              {/* Avatar */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                  {member.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-slate-900 text-sm">
                    {member.name}
                  </h4>
                  <p className="text-xs text-slate-600">
                    {member.role}
                  </p>
                </div>
              </div>
              
              {/* Description */}
              <p className="text-xs text-slate-600">
                {member.description}
              </p>
            </div>
          ))}
        </div>

        {/* Closing Statement */}
        <div className="max-w-3xl mx-auto mb-12 p-6 bg-slate-50 rounded-lg border border-slate-200">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center flex-shrink-0">
              <img
                src="/InnovatrixLogo.png"
                alt="Innovatrix Logo"
                className="w-12 h-12 object-contain"
              />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Innovatrix Platform
              </h3>
              <p className="text-sm text-slate-600">
                Contractor management platform
              </p>
            </div>
          </div>
          
          <p className="text-slate-700 text-sm mb-4">
            Built by industry-focused innovators, this platform modernizes contractor management through execution control, milestone validation, and AI-powered insights.
          </p>
          
          <div className="flex flex-wrap gap-3">
            <div className="px-3 py-1.5 rounded-md bg-white border border-slate-200 text-xs">
              <span className="font-semibold text-slate-700">Domain:</span>
              <span className="text-slate-600 ml-1">Contractor Management</span>
            </div>
            <div className="px-3 py-1.5 rounded-md bg-white border border-slate-200 text-xs">
              <span className="font-semibold text-slate-700">Category:</span>
              <span className="text-slate-600 ml-1">SaaS Platform</span>
            </div>
          </div>
        </div>

        {/* Team Poster */}
        <div className="max-w-4xl mx-auto mb-12">
          <img
            src="/hacksprin%20team%20poster.jpeg"
            alt="Team Poster"
            className="w-full h-auto max-h-96 object-cover rounded-lg border border-slate-200"
          />
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            onClick={onRestart}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 text-base font-medium"
          >
            <span>Back to Start</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TeamPage;
