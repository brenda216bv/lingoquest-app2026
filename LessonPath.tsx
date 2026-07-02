/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Unit, Lesson } from '../types';
import { 
  MessageCircle, Coffee, Home, Map, CloudLightning, Cpu, 
  Lock, Check, Star, Play, Compass 
} from 'lucide-react';
import { motion } from 'motion/react';
import mascotImg from '../assets/images/learning_mascot_owl_1782955145092.jpg';

interface LessonPathProps {
  units: Unit[];
  onSelectLesson: (lesson: Lesson) => void;
  themeClasses: {
    card: string;
    text: string;
    textMuted: string;
    border: string;
  };
}

// Map key strings to Lucide icons
const getLessonIcon = (iconName: string) => {
  const iconProps = { className: "h-6 w-6" };
  switch (iconName) {
    case 'message-circle': return <MessageCircle {...iconProps} />;
    case 'coffee': return <Coffee {...iconProps} />;
    case 'home': return <Home {...iconProps} />;
    case 'map': return <Map {...iconProps} />;
    case 'cloud-lightning': return <CloudLightning {...iconProps} />;
    case 'cpu': return <Cpu {...iconProps} />;
    default: return <Compass {...iconProps} />;
  }
};

export function LessonPath({ units, onSelectLesson, themeClasses }: LessonPathProps) {
  return (
    <div className="max-w-xl mx-auto py-6 px-4 pb-24">
      
      {/* Dynamic Welcome Banner with Mascot */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex items-start gap-4 p-5 rounded-2xl border-2 ${themeClasses.border} ${themeClasses.card} mb-8 shadow-sm`}
      >
        <div className="relative shrink-0">
          <img 
            src={mascotImg} 
            alt="Lumi el Búho Explorador" 
            referrerPolicy="no-referrer"
            className="w-16 h-16 rounded-full border-2 border-emerald-400 bg-white object-cover"
          />
          <span className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-white bg-emerald-500 animate-pulse" />
        </div>
        
        <div className="flex-1">
          <div className="relative bg-slate-100 dark:bg-slate-800 p-3.5 rounded-2xl rounded-tl-none border border-slate-200 dark:border-slate-700">
            <p className="text-sm font-sans font-medium">
              ¡Hola, recluta! Bienvenido a <strong className="text-emerald-500">LingoQuest</strong>. Avanza por el sendero, junta gemas y entrena tu vocabulario sin internet. ¡Comencemos!
            </p>
          </div>
        </div>
      </motion.div>

      {/* Level / Unit Map */}
      <div className="space-y-12">
        {units.map((unit, uIdx) => {
          const completedCount = unit.lessons.filter(l => l.isCompleted).length;
          const totalCount = unit.lessons.length;
          const percent = Math.round((completedCount / totalCount) * 100);

          return (
            <div key={unit.id} className="relative">
              
              {/* Unit Banner */}
              <div className={`p-5 rounded-2xl ${unit.color} text-white shadow-md relative overflow-hidden mb-10`}>
                <div className="absolute right-0 bottom-0 opacity-10 translate-x-4 translate-y-4">
                  <Star className="w-32 h-32" />
                </div>
                <h2 className="text-xl font-black tracking-tight font-sans uppercase">
                  {unit.title}
                </h2>
                <p className="text-sm opacity-90 mt-1 font-sans font-medium">
                  {unit.subtitle}
                </p>
                
                {/* Progress bar */}
                <div className="mt-4 flex items-center justify-between gap-4">
                  <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-white transition-all duration-500"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <span className="text-xs font-black shrink-0">
                    {completedCount}/{totalCount} completado
                  </span>
                </div>
              </div>

              {/* Zig Zag Winding Lessons Path */}
              <div className="flex flex-col items-center gap-8 relative">
                
                {unit.lessons.map((lesson, lIdx) => {
                  // Winding offsets to make zig-zag (e.g. Center, Right, Left, Center)
                  const offsets = ['translate-x-0', 'translate-x-12', '-translate-x-12', 'translate-x-4'];
                  const currentOffset = offsets[lIdx % offsets.length];

                  return (
                    <div 
                      key={lesson.id} 
                      className={`relative flex flex-col items-center group transition-all duration-300 ${currentOffset}`}
                    >
                      {/* Interactive Button */}
                      <motion.button
                        whileHover={lesson.isUnlocked ? { scale: 1.1 } : {}}
                        whileTap={lesson.isUnlocked ? { scale: 0.95 } : {}}
                        onClick={() => onSelectLesson(lesson)}
                        disabled={!lesson.isUnlocked}
                        className={`
                          relative h-20 w-20 rounded-full flex items-center justify-center
                          border-2 border-b-6 outline-none transition-all duration-150 select-none
                          ${
                            lesson.isCompleted
                              ? 'bg-amber-400 border-amber-500 text-white border-b-8 hover:border-b-4 hover:translate-y-1'
                              : lesson.isUnlocked
                                ? 'bg-emerald-500 border-emerald-600 text-white border-b-8 hover:border-b-4 hover:translate-y-1'
                                : 'bg-slate-300 border-slate-400 text-slate-500 border-b-4 cursor-not-allowed'
                          }
                        `}
                      >
                        {/* Status Checkbox / Icon overlay */}
                        <div className="absolute -top-1.5 -right-1.5 bg-white border-2 border-slate-300 rounded-full p-0.5 text-slate-500 flex items-center justify-center h-6 w-6 shadow-sm">
                          {lesson.isCompleted ? (
                            <Check className="h-4 w-4 text-emerald-500 stroke-[3]" />
                          ) : lesson.isUnlocked ? (
                            <Play className="h-3.5 w-3.5 text-emerald-500 fill-emerald-500 ml-0.5" />
                          ) : (
                            <Lock className="h-3 w-3 text-slate-400" />
                          )}
                        </div>

                        {/* Inner icon */}
                        {getLessonIcon(lesson.icon)}
                      </motion.button>

                      {/* Tooltip detail / Lesson name */}
                      <div className="mt-2 text-center max-w-[120px]">
                        <p className={`text-xs font-bold font-sans tracking-tight leading-tight ${lesson.isUnlocked ? themeClasses.text : 'text-slate-400'}`}>
                          {lesson.title}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {lesson.isCompleted ? '¡Dominado!' : lesson.isUnlocked ? `${lesson.xpReward} XP` : 'Bloqueado'}
                        </p>
                      </div>

                    </div>
                  );
                })}

              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
