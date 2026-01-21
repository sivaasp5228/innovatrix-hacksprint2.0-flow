import React from 'react';
import { Users, Code, Palette, BarChart3, Presentation, Lightbulb, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TeamPageProps {
  onRestart: () => void;
}

const teamMembers = [
  {
    name: 'SIVAA S P',
    role: 'Team Leader / Product & SDG Lead',
    icon: <Users className="w-6 h-6" />,
    color: 'primary',
    description: 'Leading the team and product vision',
  },
  {
    name: 'RITHANYAA R',
    role: 'Frontend Developer',
    icon: <Code className="w-6 h-6" />,
    color: 'secondary',
    description: 'Crafting responsive user interfaces',
  },
  {
    name: 'PRITESH R S',
    role: 'Backend Developer',
    icon: <Code className="w-6 h-6" />,
    color: 'profit',
    description: 'Designing intuitive experiences',
  },
  {
    name: 'SHRUTHI DURGA C',
    role: 'Innovator & Presenter',
    icon: <Lightbulb className="w-6 h-6" />,
    color: 'success',
    description: 'Driving data-informed decisions',
  },
  {
    name: 'DIYA MATHAN',
    role: 'UI/UX Designer',
    icon: <Palette className="w-6 h-6" />,
    color: 'secondary',
    description: 'Communicating our vision',
  },
  {
    name: 'ANGU SAKTHI',
    role: 'AI / Research Support',
    icon: <BarChart3 className="w-6 h-6" />,
    color: 'primary',
    description: 'Innovating solutions',
  },
];

const TeamPage: React.FC<TeamPageProps> = ({ onRestart }) => {
  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string; gradient: string }> = {
      primary: { 
        bg: 'bg-primary/20', 
        text: 'text-primary', 
        border: 'border-primary/30',
        gradient: 'from-primary to-[hsl(200_100%_50%)]'
      },
      secondary: { 
        bg: 'bg-secondary/20', 
        text: 'text-secondary', 
        border: 'border-secondary/30',
        gradient: 'from-secondary to-[hsl(300_80%_50%)]'
      },
      success: { 
        bg: 'bg-success/20', 
        text: 'text-success', 
        border: 'border-success/30',
        gradient: 'from-success to-[hsl(120_100%_50%)]'
      },
      profit: { 
        bg: 'bg-profit/20', 
        text: 'text-profit', 
        border: 'border-profit/30',
        gradient: 'from-profit to-[hsl(35_100%_60%)]'
      },
    };
    return colors[color] || colors.primary;
  };

  return (
    <div className="min-h-screen bg-gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]" />
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-4">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">The Team</span>
          </div>
          <h2 className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Team <span className="text-gradient-primary">INNOVATRIX</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Execution-first innovators from KPR College of Arts & Science, Coimbatore
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {teamMembers.map((member, index) => {
            const colors = getColorClasses(member.color);
            return (
              <div
                key={index}
                className={`game-card p-6 text-center hover-glow transition-all duration-300 group animate-fade-in-up stagger-${index + 1} opacity-0`}
              >
                {/* Avatar */}
                <div className="relative mx-auto mb-4">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${colors.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <div className="text-white">{member.icon}</div>
                  </div>
                  {/* Status indicator */}
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-success flex items-center justify-center border-2 border-background">
                    <Sparkles className="w-3 h-3 text-success-foreground" />
                  </div>
                </div>
                
                {/* Info */}
                <h4 className="font-orbitron text-lg font-bold text-foreground mb-1">
                  {member.name}
                </h4>
                <div className={`inline-block px-3 py-1 rounded-full ${colors.bg} ${colors.text} text-xs font-semibold mb-3`}>
                  {member.role}
                </div>
                <p className="text-sm text-muted-foreground">
                  {member.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Closing Statement */}
        <div className="max-w-3xl mx-auto text-center mb-12 animate-fade-in-up stagger-6 opacity-0">
          <div className="game-card p-8">
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl bg-gradient-to-br from-primary/20 via-secondary/20 to-profit/20 border border-primary/30 flex items-center justify-center mx-auto mb-6">
              <img
                src="/InnovatrixLogo.png"
                alt="Innovatrix Logo"
                className="w-20 h-20 md:w-24 md:h-24 object-contain"
                style={{
                  filter:
                    'drop-shadow(0 0 18px hsl(var(--primary) / 0.55)) drop-shadow(0 0 28px hsl(var(--secondary) / 0.35)) drop-shadow(0 0 36px hsl(var(--profit) / 0.25))',
                }}
              />
            </div>
            <h3 className="font-orbitron text-2xl font-bold text-foreground mb-4">
              "Built by Team INNOVATRIX"
            </h3>
            <p className="text-lg text-muted-foreground">
              Execution-first innovators building the future of contractor management.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/30 border border-border">
                <span className="text-primary font-bold">Domain:</span>
                <span className="text-foreground">RENTR Special Track</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/30 border border-border">
                <span className="text-success font-bold">Category:</span>
                <span className="text-foreground">Software</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto mb-10 animate-fade-in-up stagger-6 opacity-0">
          <div className="game-card p-4 md:p-6">
            <img
              src="/hacksprin%20team%20poster.jpeg"
              alt="HackSprint Team Poster"
              className="w-full h-auto max-h-[78vh] object-contain rounded-xl border border-primary/20"
              style={{
                filter: 'drop-shadow(0 0 22px hsl(var(--primary) / 0.25))',
              }}
            />
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="profit" size="lg" onClick={onRestart} className="group">
            <span>Explore Again</span>
            <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TeamPage;
