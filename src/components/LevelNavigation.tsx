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
    <nav className="fixed left-0 top-0 h-full w-20 bg-white border-r border-slate-200 z-50 flex flex-col items-center py-4 gap-1">
      <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center mb-4 text-white font-semibold text-sm">
        IX
      </div>
      
      <div className="flex-1 flex flex-col gap-0.5 overflow-y-auto">
        {levels.map((level) => (
          <button
            key={level.id}
            onClick={() => onLevelChange(level.id)}
            className={cn(
              "group relative w-14 h-14 rounded-lg flex items-center justify-center transition-all duration-200 text-slate-600",
              currentLevel === level.id
                ? "bg-blue-50 text-blue-600 border border-blue-200"
                : "bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50"
            )}
            title={level.title}
          >
            <div className="transition-all duration-200">
              {level.icon}
            </div>
            
            {/* Level indicator */}
            <span className={cn(
              "absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center",
              currentLevel === level.id
                ? "bg-blue-600 text-white"
                : "bg-slate-200 text-slate-700"
            )}>
              {level.id}
            </span>
            
            {/* Tooltip */}
            <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50 pointer-events-none font-medium">
              {level.title}
            </div>
          </button>
        ))}
      </div>
      
      {/* Progress indicator */}
      <div className="mt-4 w-1 h-24 bg-slate-200 rounded-full overflow-hidden">
        <div 
          className="w-full bg-blue-600 rounded-full transition-all duration-500"
          style={{ height: `${(currentLevel / levels.length) * 100}%` }}
        />
      </div>
    </nav>
  );
};

export default LevelNavigation;
