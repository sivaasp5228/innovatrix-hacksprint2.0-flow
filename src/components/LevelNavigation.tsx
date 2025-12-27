import React from 'react';
import { cn } from '@/lib/utils';

interface Level {
  id: number;
  title: string;
  shortTitle: string;
  icon: React.ReactNode;
}

interface LevelNavigationProps {
  levels: Level[];
  currentLevel: number;
  onLevelChange: (level: number) => void;
}

const LevelNavigation: React.FC<LevelNavigationProps> = ({
  levels,
  currentLevel,
  onLevelChange,
}) => {
  return (
    <nav className="fixed left-0 top-0 h-full w-20 bg-card/80 backdrop-blur-xl border-r border-border z-50 flex flex-col items-center py-6 gap-2">
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6 shadow-[0_0_20px_hsl(var(--primary)/0.5)]">
        <span className="font-orbitron font-bold text-primary-foreground text-sm">IX</span>
      </div>
      
      <div className="flex-1 flex flex-col gap-1 overflow-y-auto scrollbar-hide">
        {levels.map((level) => (
          <button
            key={level.id}
            onClick={() => onLevelChange(level.id)}
            className={cn(
              "group relative w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300",
              currentLevel === level.id
                ? "bg-primary/20 border-2 border-primary shadow-[0_0_20px_hsl(var(--primary)/0.4)]"
                : "bg-muted/30 border border-border hover:border-primary/50 hover:bg-primary/5"
            )}
          >
            <div className={cn(
              "transition-all duration-300",
              currentLevel === level.id ? "text-primary" : "text-muted-foreground group-hover:text-primary"
            )}>
              {level.icon}
            </div>
            
            {/* Level indicator */}
            <span className={cn(
              "absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center font-orbitron",
              currentLevel === level.id
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            )}>
              {level.id}
            </span>
            
            {/* Tooltip */}
            <div className="absolute left-full ml-3 px-3 py-2 bg-card border border-border rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50 pointer-events-none">
              <span className="text-sm font-medium text-foreground">{level.title}</span>
              <div className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-2 h-2 bg-card border-l border-b border-border rotate-45" />
            </div>
          </button>
        ))}
      </div>
      
      {/* Progress indicator */}
      <div className="mt-4 w-1 h-32 bg-muted rounded-full overflow-hidden">
        <div 
          className="w-full bg-gradient-to-b from-primary to-secondary rounded-full transition-all duration-500"
          style={{ height: `${(currentLevel / levels.length) * 100}%` }}
        />
      </div>
    </nav>
  );
};

export default LevelNavigation;
