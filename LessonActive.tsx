/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Question, Lesson, Achievement } from '../types';
import { 
  X, Heart, Volume2, CheckCircle2, AlertCircle, 
  Sparkles, Award, Gem, Flame, CornerDownRight, HelpCircle, Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import mascotImg from '../assets/images/learning_mascot_owl_1782955145092.jpg';

interface LessonActiveProps {
  lesson: Lesson;
  currentQuestionIndex: number;
  heartsRemaining: number;
  correctCount: number;
  lessonFinished: boolean;
  lessonSummary: {
    xpEarned: number;
    gemsEarned: number;
    levelUp: boolean;
    unlockedAchievements: Achievement[];
  } | null;
  
  // Card interaction states
  selectedOption: string | null;
  selectedWordBlocks: string[];
  selectedPairs: { left: string | null; right: string | null };
  completedPairs: string[];
  failedPairAttempt: boolean;
  answerChecked: boolean;
  isAnswerCorrect: boolean | null;
  
  // Handlers
  onSelectOption: (option: string) => void;
  onTapWordBlock: (word: string) => void;
  onPairSelection: (term: string, type: 'left' | 'right') => void;
  onCheckAnswer: () => void;
  onNextQuestion: () => void;
  onExit: () => void;
  
  themeClasses: {
    bg: string;
    card: string;
    text: string;
    textMuted: string;
    border: string;
  };
}

export function LessonActive({
  lesson,
  currentQuestionIndex,
  heartsRemaining,
  correctCount,
  lessonFinished,
  lessonSummary,
  selectedOption,
  selectedWordBlocks,
  selectedPairs,
  completedPairs,
  failedPairAttempt,
  answerChecked,
  isAnswerCorrect,
  onSelectOption,
  onTapWordBlock,
  onPairSelection,
  onCheckAnswer,
  onNextQuestion,
  onExit,
  themeClasses,
}: LessonActiveProps) {
  
  const currentQuestion: Question = lesson.questions[currentQuestionIndex];
  const progressPercent = Math.round((currentQuestionIndex / lesson.questions.length) * 100);

  // Play pronunciation simulator
  const playSimulatedAudio = (phonetic: string) => {
    // We can simulate an audio visualizer or browser TTS
    if ('speechSynthesis' in window) {
      const textToSpeak = currentQuestion.type === 'multiple-choice' || currentQuestion.type === 'tap-complete'
        ? currentQuestion.correctAnswer as string
        : currentQuestion.prompt.replace('Traduce:', '').trim();
      
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = 'en-US';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Rendering individual card styles
  const renderQuestionBody = () => {
    if (!currentQuestion) return null;

    switch (currentQuestion.type) {
      case 'multiple-choice':
      case 'tap-complete':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-lg mx-auto">
            {currentQuestion.options?.map((option, idx) => {
              const letter = String.fromCharCode(65 + idx); // A, B, C...
              const isSelected = selectedOption === option;
              
              return (
                <motion.button
                  key={option}
                  whileHover={!answerChecked ? { scale: 1.02 } : {}}
                  whileTap={!answerChecked ? { scale: 0.98 } : {}}
                  onClick={() => onSelectOption(option)}
                  disabled={answerChecked}
                  className={`
                    w-full text-left p-4 rounded-2xl border-2 border-b-6 outline-none transition-all duration-150
                    flex items-center gap-4 text-sm font-bold font-sans cursor-pointer
                    ${
                      isSelected
                        ? 'bg-blue-50 border-blue-500 text-blue-600 border-b-2 translate-y-1'
                        : answerChecked
                          ? 'bg-slate-100 border-slate-200 text-slate-400 border-b-2 cursor-default'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                    }
                  `}
                >
                  <span className={`
                    h-8 w-8 rounded-lg flex items-center justify-center font-black text-xs shrink-0 border
                    ${
                      isSelected
                        ? 'bg-blue-500 text-white border-blue-600'
                        : 'bg-slate-100 text-slate-500 border-slate-200'
                    }
                  `}>
                    {letter}
                  </span>
                  <span className="flex-1">{option}</span>
                </motion.button>
              );
            })}
          </div>
        );

      case 'translate':
        // Available word pool
        const wordPool = currentQuestion.options || [];
        
        return (
          <div className="w-full max-w-xl mx-auto space-y-6">
            
            {/* Active phrase constructor line */}
            <div className={`p-4 rounded-2xl border-2 border-dashed ${themeClasses.border} bg-white/40 min-h-[72px] flex flex-wrap gap-2 items-center justify-center`}>
              {selectedWordBlocks.map((word) => (
                <motion.button
                  key={word}
                  layoutId={`word-${word}`}
                  onClick={() => onTapWordBlock(word)}
                  disabled={answerChecked}
                  className="bg-white border-2 border-b-4 border-slate-200 active:border-b-2 text-slate-800 px-4 py-2 rounded-xl text-sm font-bold shadow-sm flex items-center gap-1 cursor-pointer"
                >
                  {word}
                </motion.button>
              ))}
              {selectedWordBlocks.length === 0 && (
                <span className={`text-xs ${themeClasses.textMuted} italic`}>
                  Toca las palabras de abajo para traducir...
                </span>
              )}
            </div>

            {/* Word pool blocks selector */}
            <div className="flex flex-wrap gap-3 items-center justify-center pt-4">
              {wordPool.map((word) => {
                const isUsed = selectedWordBlocks.includes(word);
                
                return (
                  <motion.button
                    key={word}
                    onClick={() => onTapWordBlock(word)}
                    disabled={isUsed || answerChecked}
                    className={`
                      px-4 py-2 rounded-xl text-sm font-bold border-2 outline-none transition-all
                      ${
                        isUsed
                          ? 'bg-slate-200 border-slate-200 text-slate-300 pointer-events-none'
                          : 'bg-white border-b-4 border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer'
                      }
                    `}
                  >
                    {word}
                  </motion.button>
                );
              })}
            </div>
          </div>
        );

      case 'pair-matching':
        if (!currentQuestion.pairs) return null;
        
        // Randomize terms or lists (we can extract left values and right values)
        // To avoid randomizing on every render, we can use the pre-defined structure or just list them.
        const leftTerms = currentQuestion.pairs.map((p) => p.left);
        // We sort right terms to scramble them so they are not side-by-side
        const rightTerms = [...currentQuestion.pairs.map((p) => p.right)].reverse();

        return (
          <div className="grid grid-cols-2 gap-4 w-full max-w-md mx-auto">
            {/* Left Column (English / Native) */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-center tracking-wider text-slate-400 uppercase mb-2">Inglés</h4>
              {leftTerms.map((term) => {
                const isPaired = completedPairs.includes(term);
                const isSelected = selectedPairs.left === term;
                
                return (
                  <button
                    key={term}
                    disabled={isPaired || answerChecked}
                    onClick={() => onPairSelection(term, 'left')}
                    className={`
                      w-full p-3 rounded-xl border-2 text-center text-xs font-bold transition-all duration-150 cursor-pointer
                      ${
                        isPaired
                          ? 'bg-emerald-100 border-emerald-300 text-emerald-600 cursor-default'
                          : isSelected
                            ? 'bg-indigo-50 border-indigo-400 text-indigo-600'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }
                      ${failedPairAttempt && isSelected ? 'border-red-400 animate-shake text-red-500' : ''}
                    `}
                  >
                    {term}
                  </button>
                );
              })}
            </div>

            {/* Right Column (Spanish / Translated) */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-center tracking-wider text-slate-400 uppercase mb-2">Español</h4>
              {rightTerms.map((term) => {
                const correspondingLeft = currentQuestion.pairs?.find((p) => p.right === term)?.left || '';
                const isPaired = completedPairs.includes(correspondingLeft);
                const isSelected = selectedPairs.right === term;

                return (
                  <button
                    key={term}
                    disabled={isPaired || answerChecked}
                    onClick={() => onPairSelection(term, 'right')}
                    className={`
                      w-full p-3 rounded-xl border-2 text-center text-xs font-bold transition-all duration-150 cursor-pointer
                      ${
                        isPaired
                          ? 'bg-emerald-100 border-emerald-300 text-emerald-600 cursor-default'
                          : isSelected
                            ? 'bg-indigo-50 border-indigo-400 text-indigo-600'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }
                      ${failedPairAttempt && isSelected ? 'border-red-400 animate-shake text-red-500' : ''}
                    `}
                  >
                    {term}
                  </button>
                );
              })}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  // Rendering rewards & completion screen
  if (lessonFinished && lessonSummary) {
    return (
      <div className={`fixed inset-0 z-50 overflow-y-auto ${themeClasses.bg} flex items-center justify-center p-4`}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`w-full max-w-lg p-8 rounded-3xl border-2 ${themeClasses.border} ${themeClasses.card} text-center space-y-6 shadow-xl relative overflow-hidden`}
        >
          {/* Confetti sparkle overlays */}
          <div className="absolute top-0 inset-x-0 h-48 bg-linear-to-b from-amber-400/10 to-transparent pointer-events-none" />
          
          <div className="flex justify-center relative">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              <img 
                src={mascotImg} 
                alt="Festejo" 
                referrerPolicy="no-referrer"
                className="w-24 h-24 rounded-full border-4 border-amber-400 object-cover shadow-md bg-white"
              />
            </motion.div>
            <Sparkles className="h-8 w-8 text-amber-500 fill-amber-400 absolute -top-2 -right-2 animate-bounce" />
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-black font-sans text-amber-500 tracking-tight leading-tight uppercase">
              Lección Completada
            </h2>
            <p className="text-sm font-sans font-medium text-slate-400">
              ¡Buenísimo! Has entrenado tu cerebro con éxito.
            </p>
          </div>

          {/* Performance Box */}
          <div className="grid grid-cols-2 gap-4">
            
            {/* XP Box */}
            <div className="bg-amber-400/5 border-2 border-amber-400/20 rounded-2xl p-4 flex flex-col items-center justify-center gap-1.5 shadow-xs">
              <Zap className="h-6 w-6 text-amber-500 fill-amber-500" />
              <span className="text-xs font-bold text-amber-500 uppercase">XP Ganados</span>
              <span className="text-xl font-black font-mono text-amber-600">+{lessonSummary.xpEarned}</span>
            </div>

            {/* Gems Box */}
            <div className="bg-sky-500/5 border-2 border-sky-500/20 rounded-2xl p-4 flex flex-col items-center justify-center gap-1.5 shadow-xs">
              <Gem className="h-6 w-6 text-sky-500 fill-sky-500" />
              <span className="text-xs font-bold text-sky-500 uppercase">Gemas Colectadas</span>
              <span className="text-xl font-black font-mono text-sky-600">+{lessonSummary.gemsEarned}</span>
            </div>

          </div>

          {/* Perfect score bonus indicator */}
          {correctCount === lesson.questions.length && (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-emerald-50 border-2 border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-900/40 p-3 rounded-2xl flex items-center justify-center gap-2"
            >
              <Sparkles className="h-5 w-5 text-emerald-500 animate-pulse" />
              <p className="text-xs font-sans font-extrabold text-emerald-600 dark:text-emerald-400">
                ¡Bono de Lección Perfecta! +10 Gemas extra agregadas.
              </p>
            </motion.div>
          )}

          {/* Level Up alert */}
          {lessonSummary.levelUp && (
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-4 rounded-2xl shadow-sm text-left flex items-center gap-3">
              <Award className="h-10 w-10 shrink-0 text-amber-300 animate-pulse" />
              <div>
                <h4 className="font-extrabold text-sm uppercase">¡SUBISTE DE NIVEL!</h4>
                <p className="text-xs opacity-90">Tus conocimientos galácticos están alcanzando una órbita superior.</p>
              </div>
            </div>
          )}

          {/* Achievements unlocked block */}
          {lessonSummary.unlockedAchievements.length > 0 && (
            <div className="space-y-2 text-left">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <Award className="h-4 w-4 text-amber-500" /> Logros Desbloqueados:
              </h4>
              <div className="space-y-2">
                {lessonSummary.unlockedAchievements.map((ach) => (
                  <div key={ach.id} className="bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-3">
                    <span className="text-xl">🏆</span>
                    <div>
                      <h5 className="text-xs font-black text-slate-800 dark:text-white">{ach.title}</h5>
                      <p className="text-[10px] text-slate-400">{ach.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2">
            <button
              onClick={onExit}
              className="w-full bg-emerald-500 border-b-6 border-emerald-600 text-white py-3 px-6 rounded-2xl font-sans font-black text-sm uppercase tracking-wider hover:border-b-2 hover:translate-y-1 transition-all duration-150 cursor-pointer"
            >
              Volver al Sendero
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`fixed inset-0 z-50 flex flex-col ${themeClasses.bg} transition-colors duration-300`}>
      
      {/* Top Session Progress Bar */}
      <nav className={`h-16 border-b-2 ${themeClasses.border} px-4 md:px-8 flex items-center justify-between gap-4 max-w-4xl w-full mx-auto shrink-0 bg-transparent`}>
        
        {/* Escape Button */}
        <button 
          onClick={onExit}
          className="text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
          title="Salir de la sesión"
        >
          <X className="h-6 w-6 stroke-[2.5]" />
        </button>

        {/* Level bar */}
        <div className="flex-1 max-w-xl">
          <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-300/40">
            <motion.div 
              className="h-full bg-linear-to-r from-emerald-400 to-teal-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Lives (Hearts) Counter */}
        <div className="flex items-center gap-1 text-rose-500 font-black font-mono">
          <Heart className="h-6 w-6 fill-rose-500 stroke-[2] animate-pulse" />
          <span>{heartsRemaining}</span>
        </div>

      </nav>

      {/* Main Lesson Active Area */}
      <main className="flex-1 overflow-y-auto px-4 py-8 flex flex-col items-center justify-center max-w-2xl w-full mx-auto gap-8">
        
        {/* Speaker / Pronunciation box */}
        <div className="w-full text-center space-y-4">
          <span className="bg-indigo-100 text-indigo-700 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border border-indigo-200">
            {currentQuestion.type === 'multiple-choice' ? 'Opción Múltiple' : currentQuestion.type === 'translate' ? 'Traduce la frase' : currentQuestion.type === 'pair-matching' ? 'Empareja los términos' : 'Completa la frase'}
          </span>
          
          <h3 className={`text-xl md:text-2xl font-sans font-black tracking-tight leading-tight ${themeClasses.text}`}>
            {currentQuestion.prompt}
          </h3>

          {/* Phonetic transcription and interactive synthesized text-to-speech button */}
          {(currentQuestion.audioSimulated || currentQuestion.type === 'translate') && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => playSimulatedAudio(currentQuestion.audioSimulated || '')}
              className="inline-flex items-center gap-2 bg-indigo-50 border-2 border-indigo-200 text-indigo-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-indigo-100 cursor-pointer"
            >
              <Volume2 className="h-4 w-4" />
              <span>Escuchar Pronunciación</span>
              {currentQuestion.audioSimulated && (
                <span className="font-mono text-indigo-400 font-medium">{currentQuestion.audioSimulated}</span>
              )}
            </motion.button>
          )}
        </div>

        {/* Question exercise component body */}
        <div className="w-full">
          {renderQuestionBody()}
        </div>

        {/* Inline Hints if user is stuck */}
        {currentQuestion.hint && !answerChecked && (
          <div className="flex items-start gap-2 bg-slate-500/5 max-w-md p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <HelpCircle className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
            <p className="text-xs text-slate-400 italic leading-relaxed">
              <strong>Pista de supervivencia:</strong> {currentQuestion.hint}
            </p>
          </div>
        )}

      </main>

      {/* Persistent Bottom Feedback Drawer */}
      <footer className={`shrink-0 border-t-2 ${themeClasses.border} py-4 md:py-6 px-4 md:px-8 transition-all duration-300 ${
        answerChecked 
          ? isAnswerCorrect 
            ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/30' 
            : 'bg-rose-50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/30'
          : themeClasses.card
      }`}>
        <div className="max-w-xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Answer status or feedback */}
          <div className="flex-1 w-full text-center md:text-left">
            <AnimatePresence mode="wait">
              {answerChecked ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-3 justify-center md:justify-start"
                >
                  {isAnswerCorrect ? (
                    <>
                      <CheckCircle2 className="h-8 w-8 text-emerald-500 fill-emerald-100 dark:fill-emerald-950 shrink-0" />
                      <div>
                        <h4 className="font-black text-emerald-700 dark:text-emerald-400 text-sm md:text-base uppercase">¡Es correcto! ¡Buen trabajo!</h4>
                        <p className="text-xs text-emerald-600/80 dark:text-emerald-400/80">Vas por un camino galáctico impecable.</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-8 w-8 text-rose-500 fill-rose-100 dark:fill-rose-950 shrink-0" />
                      <div className="text-left">
                        <h4 className="font-black text-rose-700 dark:text-rose-400 text-sm md:text-base uppercase">Incorrecto</h4>
                        <p className="text-xs text-rose-600 dark:text-rose-400 leading-tight">
                          <strong>Solución:</strong> {
                            Array.isArray(currentQuestion.correctAnswer)
                              ? currentQuestion.correctAnswer.join(' ')
                              : currentQuestion.correctAnswer
                          }
                        </p>
                      </div>
                    </>
                  )}
                </motion.div>
              ) : (
                <p className={`text-xs ${themeClasses.textMuted} flex items-center justify-center md:justify-start gap-1 font-medium`}>
                  <CornerDownRight className="h-4 w-4" />
                  Elige tu respuesta antes de verificar. No hay tiempo límite.
                </p>
              )}
            </AnimatePresence>
          </div>

          {/* Verification buttons */}
          <div className="w-full md:w-auto">
            {answerChecked ? (
              <button
                onClick={onNextQuestion}
                className="w-full md:w-40 bg-emerald-500 border-b-6 border-emerald-600 text-white py-3 px-6 rounded-2xl font-sans font-black text-sm uppercase tracking-wider hover:border-b-2 hover:translate-y-1 transition-all duration-150 cursor-pointer"
              >
                Continuar
              </button>
            ) : (
              <button
                disabled={
                  (currentQuestion.type === 'multiple-choice' || currentQuestion.type === 'tap-complete') 
                    ? !selectedOption 
                    : currentQuestion.type === 'translate'
                      ? selectedWordBlocks.length === 0
                      : completedPairs.length === 0
                }
                onClick={onCheckAnswer}
                className={`
                  w-full md:w-40 py-3 px-6 rounded-2xl font-sans font-black text-sm uppercase tracking-wider border-b-6 transition-all duration-150 cursor-pointer
                  ${
                    ((currentQuestion.type === 'multiple-choice' || currentQuestion.type === 'tap-complete') && !selectedOption) ||
                    (currentQuestion.type === 'translate' && selectedWordBlocks.length === 0) ||
                    (currentQuestion.type === 'pair-matching' && completedPairs.length === 0)
                      ? 'bg-slate-200 border-slate-300 text-slate-400 border-b-4 cursor-not-allowed'
                      : 'bg-emerald-500 border-emerald-600 text-white hover:border-b-2 hover:translate-y-1'
                  }
                `}
              >
                Verificar
              </button>
            )}
          </div>

        </div>
      </footer>

    </div>
  );
}
