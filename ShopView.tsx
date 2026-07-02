/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StoreItem, UserStats } from '../types';
import { Heart, Snowflake, Rocket, Cpu, Moon, Sunset, Gem, Check } from 'lucide-react';
import { motion } from 'motion/react';
import mascotImg from '../assets/images/learning_mascot_owl_1782955145092.jpg';

interface ShopViewProps {
  items: StoreItem[];
  stats: UserStats;
  onBuyItem: (id: string) => void;
  themeClasses: {
    card: string;
    text: string;
    textMuted: string;
    border: string;
  };
}

const getShopIcon = (iconName: string) => {
  const iconProps = { className: "h-8 w-8 text-sky-500 shrink-0" };
  switch (iconName) {
    case 'heart': return <Heart className="h-8 w-8 text-rose-500 fill-rose-100 shrink-0" />;
    case 'snowflake': return <Snowflake className="h-8 w-8 text-sky-400 shrink-0" />;
    case 'rocket': return <Rocket className="h-8 w-8 text-purple-500 shrink-0" />;
    case 'cpu': return <Cpu className="h-8 w-8 text-emerald-500 shrink-0" />;
    case 'moon': return <Moon className="h-8 w-8 text-indigo-500 shrink-0 animate-pulse" />;
    case 'sunset': return <Sunset className="h-8 w-8 text-amber-500 shrink-0" />;
    default: return <Gem {...iconProps} />;
  }
};

export function ShopView({ items, stats, onBuyItem, themeClasses }: ShopViewProps) {
  return (
    <div className="max-w-xl mx-auto py-6 px-4 pb-24 space-y-8 animate-fade-in">
      
      {/* Gem Status Header */}
      <div className={`p-6 rounded-2xl border-2 ${themeClasses.border} ${themeClasses.card} shadow-sm flex items-center justify-between gap-4 overflow-hidden relative`}>
        <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 opacity-5">
          <Gem className="w-32 h-32 text-sky-500" />
        </div>
        <div>
          <h3 className="font-sans font-black text-lg tracking-tight uppercase">Bazar de LingoQuest</h3>
          <p className={`text-xs ${themeClasses.textMuted} font-medium mt-0.5`}>
            Canjea tus gemas cósmicas por mejoras y cosméticos visuales.
          </p>
        </div>
        <div className="bg-sky-50 px-4 py-2 rounded-2xl border-2 border-sky-200 flex items-center gap-1.5 font-sans font-black text-sky-600 shadow-xs">
          <Gem className="h-5 w-5 text-sky-500 fill-sky-500" />
          <span>{stats.gems}</span>
        </div>
      </div>

      {/* Grid List of Items */}
      <div className="space-y-4">
        {items.map((item) => {
          // Check if heart refilling is not needed (hearts are already full)
          const isHeartAndFull = item.type === 'heart' && stats.hearts >= stats.maxHearts;
          const isStreakAndActive = item.type === 'streak_freeze' && stats.streakFreezeActive;
          const alreadyPurchasedNonConsumable = item.type !== 'heart' && item.purchased;

          return (
            <motion.div
              key={item.id}
              whileHover={{ y: -2 }}
              className={`p-4 rounded-2xl border-2 ${themeClasses.border} ${themeClasses.card} shadow-xs flex items-center justify-between gap-4 transition-all duration-200`}
            >
              <div className="flex items-center gap-4">
                {/* Product Icon */}
                <div className={`h-14 w-14 rounded-xl flex items-center justify-center bg-slate-50 border border-slate-100 shadow-2xs shrink-0`}>
                  {getShopIcon(item.icon)}
                </div>
                
                {/* Product Text details */}
                <div className="space-y-0.5">
                  <h4 className="text-sm font-sans font-black tracking-tight flex items-center gap-1.5">
                    {item.name}
                    {alreadyPurchasedNonConsumable && (
                      <span className="bg-emerald-50 text-emerald-600 text-[9px] font-black uppercase px-1.5 py-0.5 rounded border border-emerald-200 flex items-center gap-0.5">
                        <Check className="h-2.5 w-2.5 stroke-[3]" /> Adquirido
                      </span>
                    )}
                    {isStreakAndActive && (
                      <span className="bg-sky-50 text-sky-600 text-[9px] font-black uppercase px-1.5 py-0.5 rounded border border-sky-200">
                        Activo
                      </span>
                    )}
                  </h4>
                  <p className={`text-xs ${themeClasses.textMuted} leading-tight`}>
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Purchase button or state descriptor */}
              <div className="shrink-0">
                {alreadyPurchasedNonConsumable ? (
                  <button 
                    disabled
                    className="bg-slate-100 dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700 font-sans font-bold text-xs py-2 px-3 rounded-xl uppercase tracking-wider cursor-default"
                  >
                    Desbloqueado
                  </button>
                ) : (
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onBuyItem(item.id)}
                    disabled={isHeartAndFull || (item.type === 'streak_freeze' && isStreakAndActive)}
                    className={`
                      py-2 px-4 rounded-xl font-sans font-black text-xs uppercase tracking-wider border-b-4 transition-all cursor-pointer
                      ${
                        isHeartAndFull
                          ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                          : stats.gems < item.cost
                            ? 'bg-slate-100 border-slate-300 text-slate-400 border-b-2'
                            : 'bg-sky-500 border-sky-600 text-white hover:border-b-2 hover:translate-y-0.5 shadow-sm'
                      }
                    `}
                  >
                    {isHeartAndFull ? (
                      'Lleno'
                    ) : (
                      <span className="flex items-center gap-1.5 justify-center">
                        <Gem className="h-3.5 w-3.5 text-white fill-white" />
                        <span>{item.cost}</span>
                      </span>
                    )}
                  </motion.button>
                )}
              </div>

            </motion.div>
          );
        })}
      </div>

      {/* Decorative Shop Help Mascot Tip */}
      <div className={`p-4 rounded-2xl bg-indigo-50 border border-indigo-100 dark:bg-indigo-950/20 dark:border-indigo-900/30 flex items-start gap-4`}>
        <img 
          src={mascotImg} 
          alt="Lumi shop advice" 
          referrerPolicy="no-referrer"
          className="w-12 h-12 rounded-full border border-indigo-200 bg-white object-cover shadow-2xs"
        />
        <div className="space-y-1">
          <h5 className="text-xs font-black text-indigo-700 dark:text-indigo-400 uppercase tracking-tight">Consejo Cósmico:</h5>
          <p className="text-[11px] text-indigo-600/80 dark:text-indigo-400/80 leading-relaxed">
            ¿Te quedaste sin gemas? No te preocupes. Cada lección completada con éxito te otorga gemas brillantes, ¡y obtendrás un bono extra si terminas con todos tus corazones intactos!
          </p>
        </div>
      </div>

    </div>
  );
}
