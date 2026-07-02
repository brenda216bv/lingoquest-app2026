/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface UserStats {
  xp: number;
  level: number;
  streak: number;
  lastActiveDate: string | null; // YYYY-MM-DD
  hearts: number;
  maxHearts: number;
  gems: number;
  unlockedAvatars: string[];
  activeAvatar: string;
  unlockedThemes: string[];
  activeTheme: string;
  streakFreezeActive: boolean;
  totalLessonsCompleted: number;
  totalCorrectAnswers: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  gemReward: number;
  unlocked: boolean;
  progress: number;
  target: number;
  icon: string;
}

export type QuestionType = 'multiple-choice' | 'translate' | 'pair-matching' | 'tap-complete';

export interface Question {
  id: string;
  type: QuestionType;
  prompt: string;
  options?: string[]; // Para opción múltiple o selección de palabras
  correctAnswer?: string | string[]; // El texto correcto o el orden de palabras
  hint?: string;
  pairs?: { left: string; right: string }[]; // Para emparejar palabras
  audioSimulated?: string; // Transcripción fonética divertida
}

export interface Lesson {
  id: string;
  unitId: string;
  title: string;
  description: string;
  icon: string; // Icon identifier (e.g. 'book', 'star', 'chat')
  xpReward: number;
  gemReward: number;
  isCompleted: boolean;
  isUnlocked: boolean;
  questions: Question[];
}

export interface Unit {
  id: string;
  title: string;
  subtitle: string;
  color: string; // Tailwind class color like 'bg-emerald-500'
  textColor: string; // Tailwind class text color like 'text-emerald-500'
  lessons: Lesson[];
}

export interface StoreItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  icon: string;
  type: 'heart' | 'streak_freeze' | 'avatar' | 'theme';
  value?: string; // e.g., URL or Tailwind theme name
  purchased: boolean;
}

export interface LessonProgress {
  lessonId: string;
  currentQuestionIndex: number;
  heartsRemaining: number;
  correctCount: number;
  xpEarned: number;
  gemsEarned: number;
  wrongAnswersList: string[]; // Track indices of wrong answers to repeat them (optional)
}
