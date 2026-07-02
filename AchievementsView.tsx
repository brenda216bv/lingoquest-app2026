/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Achievement } from '../types';
import { Compass, Zap, Gem, Award, CheckCircle, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface AchievementsViewProps {
  achievements: Achievement[];
  themeClasses: {
    card: string;
    text: string;
    textMuted: string;
    border: string;
  };
}

const getAchievementIcon = (iconName: string) => {
  const iconProps = { className: "h-7 w-7 text-amber-500 fill-amber-100 shrink-0" };
  switch (iconName) {
    case 'compass': return <Compass {...iconProps} />;
    case 'zap': return <Zap className="h-7 w-7 text-amber-500 fill-amber-500 shrink-0" />;
    case 'gem': return <Gem className="h-7 w-7 text-sky-500 fill-sky-500 shrink-0" />;
    case 'award': return <Award {...iconProps} />;
    default: return <Award {...iconProps} />;
  }
};

export function AchievementsView({ achievements, themeClasses }: AchievementsViewProps) {
  return (
    <div className="max-w-xl mx-auto py-6 px-4 pb-24 space-y-6 animate-fade-in">
      
      {/* Overview header */}
      <div className="space-y-1">
        <h3 className="font-sans font-black text-xl tracking-tight uppercase">Tus Trofeos y Logros</h3>
        <p className={`text-xs ${themeClasses.textMuted} font-medium`}>
          Completa desafíos de aprendizaje durante tus expediciones para desbloquear recompensas masivas de experiencia y gemas.
        </p>
      </div>

      {/* Grid listing achievements */}
      <div className="space-y-4">
        {achievements.map((ach) => {
          const percent = Math.min(100, Math.round((ach.progress / ach.target) * 100));
          
          return (
            <motion.div
              key={ach.id}
              whileHover={{ scale: 1.01 }}
              className={`p-5 rounded-2xl border-2 ${themeClasses.border} ${themeClasses.card} shadow-xs flex flex-col sm:flex-row items-start sm:items-center gap-4 relative overflow-hidden`}
            >
              {/* Left Badge Icon */}
              <div className={`h-14 w-14 rounded-2xl flex items-center justify-center shrink-0 border-2
                ${
                  ach.unlocked 
                    ? 'bg-gradient-to-tr from-amber-100 to-amber-200 border-amber-300' 
                    : 'bg-slate-100 border-slate-200 text-slate-400'
                }
              `}>
                {getAchievementIcon(ach.icon)}
              </div>

              {/* Central Information */}
              <div className="flex-1 space-y-2 w-full">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-sans font-black tracking-tight flex items-center gap-1.5">
                      {ach.title}
                      {ach.unlocked && (
                        <span className="text-emerald-500 flex items-center gap-0.5 text-[10px] font-bold bg-emerald-50 px-1.5 py-0.5 rounded-md border border-emerald-100 uppercase">
                          <CheckCircle className="h-3 w-3 stroke-[2.5]" /> Desbloqueado
                        </span>
                      )}
                    </h4>
                    <p className={`text-xs ${themeClasses.textMuted} leading-tight mt-0.5`}>
                      {ach.description}
                    </p>
                  </div>
                  
                  {/* XP / Gem payout descriptors */}
                  <div className="text-right shrink-0">
                    <span className="inline-flex items-center gap-0.5 bg-amber-500/10 text-amber-700 text-[10px] font-black px-1.5 py-0.5 rounded border border-amber-500/20 mr-1.5 uppercase font-mono">
                      +{ach.xpReward} XP
                    </span>
                    <span className="inline-flex items-center gap-0.5 bg-sky-500/10 text-sky-700 text-[10px] font-black px-1.5 py-0.5 rounded border border-sky-500/20 uppercase font-mono">
                      +{ach.gemReward} Gemas
                    </span>
                  </div>
                </div>

                {/* Progress Indicators */}
                <div className="space-y-1">
                  <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200/50">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        ach.unlocked 
                          ? 'bg-linear-to-r from-amber-400 to-amber-500' 
                          : 'bg-linear-to-r from-blue-400 to-blue-500'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold font-mono">
                    <span>{percent}% Completado</span>
                    <span>{ach.progress} / {ach.target}</span>
                  </div>
                </div>

              </div>

            </motion.div>
          );
        })}
      </div>

    </div>
  );
}
