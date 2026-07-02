/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface VisualTheme {
  bg: string;
  card: string;
  text: string;
  textMuted: string;
  border: string;
  navActive: string;
  navInactive: string;
  shadow: string;
}

export function getThemeClasses(themeId: string): VisualTheme {
  switch (themeId) {
    case 'cosmic_dark':
      return {
        bg: 'bg-slate-950 min-h-screen text-slate-100 selection:bg-indigo-500/30 selection:text-white',
        card: 'bg-slate-900/95 border-2 border-slate-800 text-slate-100 shadow-md shadow-black/40',
        text: 'text-white',
        textMuted: 'text-slate-400',
        border: 'border-slate-800',
        navActive: 'bg-indigo-950/60 border-2 border-indigo-500 text-indigo-400',
        navInactive: 'hover:bg-slate-900/50 text-slate-400 border-2 border-transparent',
        shadow: 'shadow-indigo-500/10',
      };
    case 'sunset_warm':
      return {
        bg: 'bg-amber-50/60 min-h-screen text-amber-950 selection:bg-amber-200',
        card: 'bg-orange-50 border-2 border-orange-200 text-amber-950 shadow-sm',
        text: 'text-amber-950',
        textMuted: 'text-orange-800/80',
        border: 'border-orange-200',
        navActive: 'bg-orange-100 border-2 border-orange-400 text-orange-700',
        navInactive: 'hover:bg-orange-50/50 text-orange-800/60 border-2 border-transparent',
        shadow: 'shadow-orange-200/50',
      };
    case 'light_classic':
    default:
      return {
        bg: 'bg-slate-50 min-h-screen text-slate-800 selection:bg-blue-100',
        card: 'bg-white border-2 border-slate-200 text-slate-800 shadow-sm',
        text: 'text-slate-800',
        textMuted: 'text-slate-500',
        border: 'border-slate-200',
        navActive: 'bg-blue-50 border-2 border-blue-500 text-blue-600',
        navInactive: 'hover:bg-slate-100 text-slate-500 border-2 border-transparent',
        shadow: 'shadow-slate-100',
      };
  }
}
