/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserStats } from '../types';
import { Flame, Gem, Heart, Zap, Award, Snowflake } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  stats: UserStats;
  themeClasses: {
    card: string;
    text: string;
    textMuted: string;
    border: string;
  };
}

export function Header({ stats, themeClasses }: HeaderProps) {
  return (
    <header className={`sticky top-0 z-40 w-full backdrop-blur-md border-b-2 ${themeClasses.border} ${themeClasses.card} transition-colors duration-300 py-3 px-4 md:px-8`}>
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Profile info / Level */}
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-400 to-orange-500 text-white shadow-sm"
          >
            <Award className="h-6 w-6" />
          </motion.div>
          <div>
            <h1 className="font-sans font-bold text-sm tracking-tight">
              Explorador Nivel {stats.level}
            </h1>
            <p className={`text-xs ${themeClasses.textMuted} flex items-center gap-1`}>
              <Zap className="h-3 w-3 text-amber-500 fill-amber-500" />
              {stats.xp} XP acumulados
            </p>
          </div>
        </div>

        {/* Stats Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
          
          {/* Streak */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 ${themeClasses.border} font-bold text-sm bg-orange-50/5 text-orange-600`}
            title="Días de racha de estudio consecutivos"
          >
            <Flame className="h-5 w-5 text-orange-500 fill-orange-500 animate-pulse" />
            <span>{stats.streak} {stats.streak === 1 ? 'día' : 'días'}</span>
            {stats.streakFreezeActive && (
              <Snowflake className="h-3.5 w-3.5 text-sky-400 animate-spin" title="Congelador de Racha Activo" />
            )}
          </motion.div>

          {/* Gems */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 ${themeClasses.border} font-bold text-sm text-sky-500 bg-sky-50/5`}
            title="Gemas ganadas"
          >
            <Gem className="h-4 w-4 text-sky-500 fill-sky-500" />
            <span>{stats.gems}</span>
          </motion.div>

          {/* Hearts */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 ${themeClasses.border} font-bold text-sm text-rose-500 bg-rose-50/5`}
            title="Vidas restantes para cometer errores"
          >
            <Heart className={`h-4 w-4 text-rose-500 ${stats.hearts > 0 ? 'fill-rose-500 animate-bounce' : ''}`} />
            <span>{stats.hearts}/{stats.maxHearts}</span>
          </motion.div>
        </div>

      </div>
    </header>
  );
}
