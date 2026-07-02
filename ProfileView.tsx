/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserStats } from '../types';
import { 
  User, Award, Zap, Flame, Shield, Snowflake, 
  Trash2, Palette, ShieldCheck, Heart, Sparkles, Check 
} from 'lucide-react';
import { motion } from 'motion/react';
import mascotImg from '../assets/images/learning_mascot_owl_1782955145092.jpg';

interface ProfileViewProps {
  stats: UserStats;
  onEquipAvatar: (id: string) => void;
  onEquipTheme: (id: string) => void;
  onResetProgress: () => void;
  themeClasses: {
    card: string;
    text: string;
    textMuted: string;
    border: string;
  };
}

const AVATAR_CATALOG = [
  { id: 'explorer_owl', name: 'Búho Explorador', emoji: '🦉', desc: 'Tu compañero verde clásico del aprendizaje.' },
  { id: 'astronaut_owl', name: 'Cosmonauta Lingo', emoji: '🚀', desc: 'Listo para despegar hacia órbitas avanzadas.' },
  { id: 'neon_wizard', name: 'Sabio Cibernético', emoji: '🧙‍♂️', desc: 'Maneja el código y las lenguas de la galaxia.' },
];

const THEME_CATALOG = [
  { id: 'light_classic', name: 'Clásico Esmeralda', color: 'bg-emerald-500 border-emerald-600', desc: 'El tema brillante clásico de LingoQuest.' },
  { id: 'cosmic_dark', name: 'Noche Estelar', color: 'bg-indigo-950 border-indigo-500', desc: 'Relajante fondo azul cósmico oscuro.' },
  { id: 'sunset_warm', name: 'Atardecer Cálido', color: 'bg-amber-500 border-amber-600', desc: 'Cálido degradado color coral y trigo.' },
];

export function ProfileView({
  stats,
  onEquipAvatar,
  onEquipTheme,
  onResetProgress,
  themeClasses,
}: ProfileViewProps) {
  
  const currentAvatarInfo = AVATAR_CATALOG.find(a => a.id === stats.activeAvatar);

  return (
    <div className="max-w-xl mx-auto py-6 px-4 pb-24 space-y-8 animate-fade-in">
      
      {/* Profile Header card */}
      <div className={`p-6 rounded-3xl border-2 ${themeClasses.border} ${themeClasses.card} text-center space-y-4 shadow-xs relative overflow-hidden`}>
        <div className="absolute top-0 right-0 h-24 w-24 bg-linear-to-bl from-emerald-400/10 to-transparent rounded-bl-full" />
        
        {/* Visual Mascot with active avatar emoji overlay */}
        <div className="relative inline-block">
          <img 
            src={mascotImg} 
            alt="Mascot Profile" 
            referrerPolicy="no-referrer"
            className="w-24 h-24 rounded-full border-4 border-emerald-400 mx-auto object-cover bg-white"
          />
          <span className="absolute bottom-0 right-2 text-3xl bg-white border border-slate-200 rounded-full h-10 w-10 flex items-center justify-center shadow-xs">
            {currentAvatarInfo?.emoji || '🦉'}
          </span>
        </div>

        <div className="space-y-1">
          <h2 className="text-2xl font-sans font-black tracking-tight leading-tight uppercase flex items-center justify-center gap-1.5">
            <span>Recluta del Idioma</span>
          </h2>
          <p className={`text-xs ${themeClasses.textMuted} font-mono uppercase font-bold tracking-widest`}>
            Avatar: {currentAvatarInfo?.name || 'Explorador'}
          </p>
        </div>
      </div>

      {/* Learning Analytics bento grid */}
      <div className="space-y-3">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Estadísticas de Exploración</h3>
        <div className="grid grid-cols-2 gap-3">
          
          {/* XP stat */}
          <div className={`p-4 rounded-2xl border-2 ${themeClasses.border} ${themeClasses.card} shadow-2xs flex items-center gap-3`}>
            <Zap className="h-8 w-8 text-amber-500 fill-amber-500 shrink-0" />
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">XP Totales</p>
              <p className="text-base font-black font-mono leading-tight">{stats.xp}</p>
            </div>
          </div>

          {/* Level Stat */}
          <div className={`p-4 rounded-2xl border-2 ${themeClasses.border} ${themeClasses.card} shadow-2xs flex items-center gap-3`}>
            <Award className="h-8 w-8 text-emerald-500 fill-emerald-100 shrink-0" />
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Nivel Actual</p>
              <p className="text-base font-black font-mono leading-tight">{stats.level}</p>
            </div>
          </div>

          {/* Streak Stat */}
          <div className={`p-4 rounded-2xl border-2 ${themeClasses.border} ${themeClasses.card} shadow-2xs flex items-center gap-3`}>
            <Flame className="h-8 w-8 text-orange-500 fill-orange-500 shrink-0" />
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Racha de Estudio</p>
              <p className="text-base font-black font-mono leading-tight">{stats.streak} {stats.streak === 1 ? 'día' : 'días'}</p>
            </div>
          </div>

          {/* Lessons completed */}
          <div className={`p-4 rounded-2xl border-2 ${themeClasses.border} ${themeClasses.card} shadow-2xs flex items-center gap-3`}>
            <ShieldCheck className="h-8 w-8 text-blue-500 fill-blue-500/10 shrink-0" />
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Lecciones</p>
              <p className="text-base font-black font-mono leading-tight">{stats.totalLessonsCompleted} superadas</p>
            </div>
          </div>

        </div>
      </div>

      {/* Select active Avatar module */}
      <div className="space-y-3">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Cambiar de Avatar</h3>
        <div className="space-y-2">
          {AVATAR_CATALOG.map((av) => {
            const isUnlocked = stats.unlockedAvatars.includes(av.id);
            const isActive = stats.activeAvatar === av.id;

            return (
              <div 
                key={av.id}
                className={`p-3.5 rounded-2xl border-2 ${themeClasses.border} ${themeClasses.card} flex items-center justify-between gap-4`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl shrink-0 h-10 w-10 flex items-center justify-center bg-slate-50 border border-slate-100 rounded-xl shadow-2xs">
                    {av.emoji}
                  </span>
                  <div>
                    <h4 className="text-xs font-sans font-black tracking-tight">{av.name}</h4>
                    <p className={`text-[10px] ${themeClasses.textMuted} leading-normal`}>{av.desc}</p>
                  </div>
                </div>

                <div className="shrink-0">
                  {isActive ? (
                    <span className="bg-emerald-50 text-emerald-600 text-[10px] font-black px-2 py-1 rounded-lg border border-emerald-200 flex items-center gap-0.5 uppercase">
                      <Check className="h-3 w-3 stroke-[3]" /> Activo
                    </span>
                  ) : isUnlocked ? (
                    <button
                      onClick={() => onEquipAvatar(av.id)}
                      className="bg-indigo-50 border-b-4 border-indigo-200 hover:bg-indigo-100 text-indigo-600 font-sans font-black text-[10px] py-1.5 px-3 rounded-xl uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Equipar
                    </button>
                  ) : (
                    <span className="bg-slate-100 text-slate-400 text-[9px] font-black py-1.5 px-3 rounded-lg border border-slate-200 uppercase">
                      Bloqueado
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Select active Theme module */}
      <div className="space-y-3">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
          <Palette className="h-4 w-4" /> Personalizar Tema Visual
        </h3>
        <div className="space-y-2">
          {THEME_CATALOG.map((th) => {
            const isUnlocked = stats.unlockedThemes.includes(th.id);
            const isActive = stats.activeTheme === th.id;

            return (
              <div 
                key={th.id}
                className={`p-3.5 rounded-2xl border-2 ${themeClasses.border} ${themeClasses.card} flex items-center justify-between gap-4`}
              >
                <div className="flex items-center gap-3">
                  <span className={`h-8 w-8 rounded-full border-2 ${th.color} shrink-0 shadow-2xs`} />
                  <div>
                    <h4 className="text-xs font-sans font-black tracking-tight">{th.name}</h4>
                    <p className={`text-[10px] ${themeClasses.textMuted} leading-normal`}>{th.desc}</p>
                  </div>
                </div>

                <div className="shrink-0">
                  {isActive ? (
                    <span className="bg-emerald-50 text-emerald-600 text-[10px] font-black px-2 py-1 rounded-lg border border-emerald-200 flex items-center gap-0.5 uppercase">
                      <Check className="h-3 w-3 stroke-[3]" /> Equipado
                    </span>
                  ) : isUnlocked ? (
                    <button
                      onClick={() => onEquipTheme(th.id)}
                      className="bg-indigo-50 border-b-4 border-indigo-200 hover:bg-indigo-100 text-indigo-600 font-sans font-black text-[10px] py-1.5 px-3 rounded-xl uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Aplicar
                    </button>
                  ) : (
                    <span className="bg-slate-100 text-slate-400 text-[9px] font-black py-1.5 px-3 rounded-lg border border-slate-200 uppercase" title="Cómpralo en la tienda">
                      En la Tienda
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Database control panel (Admin/Reset) */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
        <h3 className="text-xs font-black text-rose-500 uppercase tracking-widest flex items-center gap-1">
          Opciones de Depuración y Datos Locales
        </h3>
        <div className={`p-4 rounded-2xl border-2 border-rose-100 bg-rose-50/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
          <div className="space-y-0.5">
            <h4 className="text-xs font-sans font-black text-rose-700 uppercase">Reiniciar Base de Datos Local</h4>
            <p className="text-[10px] text-rose-600 leading-normal">
              Borra de forma irreversible todas las lecciones aprobadas, gemas acumuladas, compras de la tienda y la racha de estudio. Volverás a la configuración de fábrica.
            </p>
          </div>
          <button
            onClick={() => {
              if (window.confirm('¿Seguro que deseas restablecer por completo la base de datos local SQLite/Room simulada? Perderás todo tu progreso.')) {
                onResetProgress();
              }
            }}
            className="bg-rose-500 hover:bg-rose-600 text-white font-sans font-black text-xs py-2.5 px-4 rounded-xl shadow-xs uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer self-start sm:self-center shrink-0 transition-all border-b-4 border-rose-700 active:border-b-0 active:translate-y-1"
          >
            <Trash2 className="h-4 w-4" />
            <span>Borrar Todo</span>
          </button>
        </div>
      </div>

    </div>
  );
}
