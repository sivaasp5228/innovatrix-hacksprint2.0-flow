import React, { useState, useEffect } from 'react';
import { DollarSign, Rocket, AlertTriangle, CheckCircle2, Cpu, Bot, TrendingUp, Trophy, Users } from 'lucide-react';
import LevelNavigation from '@/components/LevelNavigation';
import ProfitOverview from '@/components/levels/ProfitOverview';
import WelcomePage from '@/components/levels/WelcomePage';
import ProblemStatement from '@/components/levels/ProblemStatement';
import SolutionOverview from '@/components/levels/SolutionOverview';
import TechnicalFlow from '@/components/levels/TechnicalFlow';
import InnovaAI from '@/components/levels/InnovaAI';
import ImpactSDGs from '@/components/levels/ImpactSDGs';
import CompetitorAnalysis from '@/components/levels/CompetitorAnalysis';
import TeamPage from '@/components/levels/TeamPage';

const levels = [
  { id: 0, title: 'Cost, Revenue & Profit', shortTitle: 'Profit', icon: <DollarSign className="w-5 h-5" /> },
  { id: 1, title: 'Welcome & Brand', shortTitle: 'Welcome', icon: <Rocket className="w-5 h-5" /> },
  { id: 2, title: 'Problem Statement', shortTitle: 'Problem', icon: <AlertTriangle className="w-5 h-5" /> },
  { id: 3, title: 'Our Solution', shortTitle: 'Solution', icon: <CheckCircle2 className="w-5 h-5" /> },
  { id: 4, title: 'Technical Flow', shortTitle: 'Tech', icon: <Cpu className="w-5 h-5" /> },
  { id: 5, title: 'INNOVA AI', shortTitle: 'AI', icon: <Bot className="w-5 h-5" /> },
  { id: 6, title: 'Impact & SDGs', shortTitle: 'Impact', icon: <TrendingUp className="w-5 h-5" /> },
  { id: 7, title: 'Competitors', shortTitle: 'Compare', icon: <Trophy className="w-5 h-5" /> },
  { id: 8, title: 'Team INNOVATRIX', shortTitle: 'Team', icon: <Users className="w-5 h-5" /> },
];

const Index = () => {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const navigateToLevel = (level: number) => {
    if (level === currentLevel || isTransitioning) return;
    
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentLevel(level);
      setIsTransitioning(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
  };

  const goToNextLevel = () => {
    if (currentLevel < levels.length - 1) {
      navigateToLevel(currentLevel + 1);
    }
  };

  const goToStart = () => {
    navigateToLevel(0);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        if (currentLevel < levels.length - 1) navigateToLevel(currentLevel + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        if (currentLevel > 0) navigateToLevel(currentLevel - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentLevel]);

  const renderLevel = () => {
    const transitionClass = isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100';
    
    const content = (() => {
      switch (currentLevel) {
        case 0:
          return <ProfitOverview onContinue={goToNextLevel} />;
        case 1:
          return <WelcomePage onContinue={goToNextLevel} />;
        case 2:
          return <ProblemStatement onContinue={goToNextLevel} />;
        case 3:
          return <SolutionOverview onContinue={goToNextLevel} />;
        case 4:
          return <TechnicalFlow onContinue={goToNextLevel} />;
        case 5:
          return <InnovaAI onContinue={goToNextLevel} />;
        case 6:
          return <ImpactSDGs onContinue={goToNextLevel} />;
        case 7:
          return <CompetitorAnalysis onContinue={goToNextLevel} />;
        case 8:
          return <TeamPage onRestart={goToStart} />;
        default:
          return <ProfitOverview onContinue={goToNextLevel} />;
      }
    })();

    return (
      <div className={`transition-all duration-300 ${transitionClass}`}>
        {content}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Level Navigation Sidebar */}
      <LevelNavigation
        levels={levels}
        currentLevel={currentLevel}
        onLevelChange={navigateToLevel}
      />

      {/* Main Content */}
      <main className="ml-20">
        {renderLevel()}
      </main>

      {/* Level Progress Bar (Bottom) */}
      <div className="fixed bottom-0 left-20 right-0 h-1 bg-muted z-40">
        <div 
          className="h-full bg-gradient-to-r from-primary via-secondary to-profit transition-all duration-500 ease-out"
          style={{ width: `${((currentLevel + 1) / levels.length) * 100}%` }}
        />
      </div>

      {/* Current Level Indicator */}
      <div className="fixed bottom-4 right-4 z-50">
        <div className="glass rounded-full px-4 py-2 flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Level</span>
          <span className="font-orbitron text-lg font-bold text-primary">{currentLevel}</span>
          <span className="text-xs text-muted-foreground">/ {levels.length - 1}</span>
        </div>
      </div>
    </div>
  );
};

export default Index;
