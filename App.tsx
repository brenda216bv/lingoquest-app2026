/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useLearningViewModel } from './useLearningViewModel';
import { getThemeClasses } from './components/theme';
import { Header } from './components/Header';
import { LessonPath } from './components/LessonPath';
import { LessonActive } from './components/LessonActive';
import { ShopView } from './components/ShopView';
import { AchievementsView } from './components/AchievementsView';
import { ProfileView } from './components/ProfileView';

import { 
  BookOpen, ShoppingBag, Award, User, 
  Sparkles, AlertTriangle, Info, CheckCircle 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import mascotImg from './assets/images/learning_mascot_owl_1782955145092.jpg';

export default function App() {
  const {
    activeTab,
    setActiveTab,
    userStats,
    units,
    achievements,
    storeItems,
    toastMessage,
    
    // Active Lesson states
    activeLesson,
    currentQuestionIndex,
    heartsRemaining,
    correctCount,
    lessonFinished,
    lessonSummary,
    
    // Interactive states
    selectedOption,
    selectedWordBlocks,
    selectedPairs,
    completedPairs,
    failedPairAttempt,
    answerChecked,
    isAnswerCorrect,
    
    // Actions
    startLesson,
    exitLesson,
    handleSelectOption,
    handleTapWordBlock,
    handlePairSelection,
    checkAnswer,
    nextQuestion,
    buyStoreItem,
    equipAvatar,
    equipTheme,
    resetAllProgress,
  } = useLearningViewModel();

  // Initial loading screen while reading stats
  if (!userStats) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center space-y-4">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="relative"
        >
          <img 
            src={mascotImg} 
            alt="Loading Mascot" 
            referrerPolicy="no-referrer"
            className="w-24 h-24 rounded-full border-4 border-emerald-400 bg-white object-cover"
          />
          <div className="absolute inset-0 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin" />
        </motion.div>
        <div className="space-y-1">
          <h2 className="text-lg font-sans font-black text-slate-800 uppercase tracking-tight">Cargando Academia...</h2>
          <p className="text-xs text-slate-400 font-medium">Iniciando base de datos local y sincronizando progreso...</p>
        </div>
      </div>
    );
  }

  // Retrieve current active visual theme classes
  const themeClasses = getThemeClasses(userStats.activeTheme);

  return (
    <div className={`min-h-screen pb-20 sm:pb-0 ${themeClasses.bg} transition-colors duration-300 font-sans`}>
      
      {/* Toast Notification HUD */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-4 sm:right-8 z-50 max-w-sm w-full bg-slate-900 text-white p-4 rounded-2xl shadow-xl flex items-start gap-3 border border-slate-800"
          >
            <div className="shrink-0 mt-0.5">
              {toastMessage.type === 'success' && <CheckCircle className="h-5 w-5 text-emerald-400" />}
              {toastMessage.type === 'error' && <AlertTriangle className="h-5 w-5 text-rose-400" />}
              {toastMessage.type === 'info' && <Info className="h-5 w-5 text-sky-400" />}
            </div>
            <div className="flex-1 text-xs font-sans font-semibold leading-relaxed">
              {toastMessage.text}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Render active lesson fully covering screen, bypassing general nav */}
      {activeLesson ? (
        <LessonActive
          lesson={activeLesson}
          currentQuestionIndex={currentQuestionIndex}
          heartsRemaining={heartsRemaining}
          correctCount={correctCount}
          lessonFinished={lessonFinished}
          lessonSummary={lessonSummary}
          selectedOption={selectedOption}
          selectedWordBlocks={selectedWordBlocks}
          selectedPairs={selectedPairs}
          completedPairs={completedPairs}
          failedPairAttempt={failedPairAttempt}
          answerChecked={answerChecked}
          isAnswerCorrect={isAnswerCorrect}
          onSelectOption={handleSelectOption}
          onTapWordBlock={handleTapWordBlock}
          onPairSelection={handlePairSelection}
          onCheckAnswer={checkAnswer}
          onNextQuestion={nextQuestion}
          onExit={exitLesson}
          themeClasses={themeClasses}
        />
      ) : (
        <>
          {/* Main Persistent Stats Header */}
          <Header stats={userStats} themeClasses={themeClasses} />

          {/* Main Container Content */}
          <main className="max-w-5xl mx-auto px-4 py-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === 'learn' && (
                  <LessonPath 
                    units={units} 
                    onSelectLesson={startLesson} 
                    themeClasses={themeClasses} 
                  />
                )}

                {activeTab === 'shop' && (
                  <ShopView 
                    items={storeItems} 
                    stats={userStats} 
                    onBuyItem={buyStoreItem} 
                    themeClasses={themeClasses} 
                  />
                )}

                {activeTab === 'achievements' && (
                  <AchievementsView 
                    achievements={achievements} 
                    themeClasses={themeClasses} 
                  />
                )}

                {activeTab === 'profile' && (
                  <ProfileView 
                    stats={userStats} 
                    onEquipAvatar={equipAvatar} 
                    onEquipTheme={equipTheme} 
                    onResetProgress={resetAllProgress} 
                    themeClasses={themeClasses} 
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Bottom Gamified Navigation Menu (Duolingo style) */}
          <nav className={`fixed bottom-0 inset-x-0 z-40 bg-white border-t-2 ${themeClasses.border} px-4 py-2 flex items-center justify-around sm:sticky sm:top-[100%] sm:border-t-0 sm:border-b-2 sm:max-w-md sm:mx-auto sm:mb-8 sm:rounded-2xl sm:shadow-lg shadow-black/5`}>
            
            {/* Learn Tab */}
            <button
              onClick={() => setActiveTab('learn')}
              className={`flex flex-col items-center gap-1 py-1.5 px-3.5 rounded-xl transition-all cursor-pointer select-none
                ${activeTab === 'learn' ? 'text-emerald-500 font-extrabold scale-105' : 'text-slate-400 font-bold hover:text-slate-600'}
              `}
            >
              <BookOpen className="h-5 w-5" />
              <span className="text-[10px] uppercase tracking-wider">Aprender</span>
            </button>

            {/* Shop Tab */}
            <button
              onClick={() => setActiveTab('shop')}
              className={`flex flex-col items-center gap-1 py-1.5 px-3.5 rounded-xl transition-all cursor-pointer select-none
                ${activeTab === 'shop' ? 'text-sky-500 font-extrabold scale-105' : 'text-slate-400 font-bold hover:text-slate-600'}
              `}
            >
              <ShoppingBag className="h-5 w-5" />
              <span className="text-[10px] uppercase tracking-wider">Tienda</span>
            </button>

            {/* Achievements Tab */}
            <button
              onClick={() => setActiveTab('achievements')}
              className={`flex flex-col items-center gap-1 py-1.5 px-3.5 rounded-xl transition-all cursor-pointer select-none
                ${activeTab === 'achievements' ? 'text-amber-500 font-extrabold scale-105' : 'text-slate-400 font-bold hover:text-slate-600'}
              `}
            >
              <Award className="h-5 w-5" />
              <span className="text-[10px] uppercase tracking-wider">Logros</span>
            </button>

            {/* Profile Tab */}
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex flex-col items-center gap-1 py-1.5 px-3.5 rounded-xl transition-all cursor-pointer select-none
                ${activeTab === 'profile' ? 'text-indigo-500 font-extrabold scale-105' : 'text-slate-400 font-bold hover:text-slate-600'}
              `}
            >
              <User className="h-5 w-5" />
              <span className="text-[10px] uppercase tracking-wider">Perfil</span>
            </button>

          </nav>
        </>
      )}

    </div>
  );
}
