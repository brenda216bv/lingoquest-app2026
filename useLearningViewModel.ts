/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { UserStats, Achievement, Unit, StoreItem, Lesson, Question, LessonProgress } from './types';
import { LocalDatabase } from './localDatabase';

export function useLearningViewModel() {
  // Navigation & General App State
  const [activeTab, setActiveTab] = useState<'learn' | 'shop' | 'achievements' | 'profile'>('learn');
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [units, setUnits] = useState<Unit[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [storeItems, setStoreItems] = useState<StoreItem[]>([]);
  
  // Active Lesson State
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [heartsRemaining, setHeartsRemaining] = useState<number>(5);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [wrongCount, setWrongCount] = useState<number>(0);
  
  // Interactive Exercise States
  const [selectedOption, setSelectedOption] = useState<string | null>(null); // For multiple-choice & tap-complete
  const [selectedWordBlocks, setSelectedWordBlocks] = useState<string[]>([]); // For translate (word tap builder)
  const [selectedPairs, setSelectedPairs] = useState<{ left: string | null; right: string | null }>({ left: null, right: null }); // For pair-matching
  const [completedPairs, setCompletedPairs] = useState<string[]>([]); // Paired left terms
  const [failedPairAttempt, setFailedPairAttempt] = useState<boolean>(false);
  
  // Exercise Verification
  const [answerChecked, setAnswerChecked] = useState<boolean>(false);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);
  
  // End of Lesson Summary
  const [lessonFinished, setLessonFinished] = useState<boolean>(false);
  const [lessonSummary, setLessonSummary] = useState<{
    xpEarned: number;
    gemsEarned: number;
    levelUp: boolean;
    unlockedAchievements: Achievement[];
  } | null>(null);

  // App Notifications
  const [toastMessage, setToastMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  // Load initial data from offline local storage database
  useEffect(() => {
    loadDatabaseState();
  }, []);

  const loadDatabaseState = () => {
    const stats = LocalDatabase.getUserStats();
    setUserStats(stats);
    setUnits(LocalDatabase.getUnits());
    setAchievements(LocalDatabase.getAchievements());
    setStoreItems(LocalDatabase.getStoreItems());
  };

  const showToast = (text: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Profile actions
  const equipAvatar = (avatarId: string) => {
    if (!userStats) return;
    const updated = { ...userStats, activeAvatar: avatarId };
    LocalDatabase.saveUserStats(updated);
    setUserStats(updated);
    showToast('¡Avatar equipado con éxito!', 'success');
  };

  const equipTheme = (themeId: string) => {
    if (!userStats) return;
    const updated = { ...userStats, activeTheme: themeId };
    LocalDatabase.saveUserStats(updated);
    setUserStats(updated);
    showToast('¡Tema visual aplicado!', 'success');
  };

  const resetAllProgress = () => {
    LocalDatabase.resetDatabase();
    loadDatabaseState();
    setActiveTab('learn');
    setActiveLesson(null);
    setLessonFinished(false);
    showToast('Base de datos restablecida. ¡Comienza de nuevo!', 'info');
  };

  // Shop action
  const buyStoreItem = (itemId: string) => {
    const result = LocalDatabase.buyItem(itemId);
    if (result.success) {
      setUserStats(result.stats);
      setStoreItems(LocalDatabase.getStoreItems());
      setAchievements(LocalDatabase.getAchievements());
      showToast(result.message, 'success');
    } else {
      showToast(result.message, 'error');
    }
  };

  // Interactive Exercise Actions
  const handleSelectOption = (option: string) => {
    if (answerChecked) return;
    setSelectedOption(option);
  };

  // Word Tapping Builder for Translate
  const handleTapWordBlock = (word: string) => {
    if (answerChecked) return;
    if (selectedWordBlocks.includes(word)) {
      // Remove word
      setSelectedWordBlocks(selectedWordBlocks.filter((w) => w !== word));
    } else {
      // Add word
      setSelectedWordBlocks([...selectedWordBlocks, word]);
    }
  };

  // Word Pairing logic
  const handlePairSelection = (term: string, type: 'left' | 'right') => {
    if (answerChecked) return;
    
    // If already paired, ignore
    if (completedPairs.includes(term)) return;

    const currentPairs = { ...selectedPairs };
    if (type === 'left') {
      currentPairs.left = term;
    } else {
      currentPairs.right = term;
    }

    setSelectedPairs(currentPairs);
    setFailedPairAttempt(false);

    // If both are selected, verify pair instantly
    if (currentPairs.left && currentPairs.right) {
      const activeQuestion = activeLesson?.questions[currentQuestionIndex];
      if (activeQuestion && activeQuestion.pairs) {
        // Find if they are a match
        const matchingPair = activeQuestion.pairs.find(
          (p) => p.left === currentPairs.left && p.right === currentPairs.right
        );

        if (matchingPair) {
          // Success match
          const updatedPairs = [...completedPairs, currentPairs.left];
          setCompletedPairs(updatedPairs);
          setSelectedPairs({ left: null, right: null });
          
          // Check if all pairs are successfully completed
          if (updatedPairs.length === activeQuestion.pairs.length) {
            setIsAnswerCorrect(true);
            setAnswerChecked(true);
            setCorrectCount((prev) => prev + 1);
          }
        } else {
          // Mistake in pairing
          setFailedPairAttempt(true);
          // Briefly reset pairing selections with visual feedback
          setTimeout(() => {
            setSelectedPairs({ left: null, right: null });
            setFailedPairAttempt(false);
          }, 1000);
        }
      }
    }
  };

  // Start a lesson
  const startLesson = (lesson: Lesson) => {
    if (!lesson.isUnlocked) {
      showToast('¡Esta lección está bloqueada! Completa las anteriores.', 'error');
      return;
    }
    
    // Check if user has hearts to study
    const stats = LocalDatabase.getUserStats();
    if (stats.hearts <= 0) {
      showToast('¡No tienes corazones restantes! Consigue más en la Tienda.', 'error');
      setActiveTab('shop');
      return;
    }

    setActiveLesson(lesson);
    setCurrentQuestionIndex(0);
    setHeartsRemaining(stats.hearts);
    setCorrectCount(0);
    setWrongCount(0);
    
    // Reset exercise state
    setSelectedOption(null);
    setSelectedWordBlocks([]);
    setSelectedPairs({ left: null, right: null });
    setCompletedPairs([]);
    setAnswerChecked(false);
    setIsAnswerCorrect(null);
    setLessonFinished(false);
    setLessonSummary(null);
  };

  // Exit a lesson midway
  const exitLesson = () => {
    setActiveLesson(null);
    setSelectedOption(null);
    setSelectedWordBlocks([]);
    setSelectedPairs({ left: null, right: null });
    setCompletedPairs([]);
    setAnswerChecked(false);
    setIsAnswerCorrect(null);
    setLessonFinished(false);
  };

  // Check the answer
  const checkAnswer = () => {
    if (!activeLesson) return;
    const currentQuestion = activeLesson.questions[currentQuestionIndex];
    let correct = false;

    if (currentQuestion.type === 'multiple-choice' || currentQuestion.type === 'tap-complete') {
      if (!selectedOption) {
        showToast('Por favor, selecciona una respuesta antes de continuar.', 'info');
        return;
      }
      correct = selectedOption === currentQuestion.correctAnswer;
    } else if (currentQuestion.type === 'translate') {
      if (selectedWordBlocks.length === 0) {
        showToast('Por favor, selecciona al menos una palabra.', 'info');
        return;
      }
      const constructedPhrase = selectedWordBlocks.join(' ');
      const answers = Array.isArray(currentQuestion.correctAnswer) 
        ? currentQuestion.correctAnswer.join(' ') 
        : currentQuestion.correctAnswer;
      correct = constructedPhrase.toLowerCase() === answers.toLowerCase();
    } else if (currentQuestion.type === 'pair-matching') {
      // Pair matching check happens dynamically, but fallback just in case
      correct = completedPairs.length === (currentQuestion.pairs?.length || 0);
    }

    setIsAnswerCorrect(correct);
    setAnswerChecked(true);

    if (correct) {
      setCorrectCount((prev) => prev + 1);
    } else {
      setWrongCount((prev) => prev + 1);
      const newHearts = Math.max(0, heartsRemaining - 1);
      setHeartsRemaining(newHearts);

      // Instantly deduct heart from the database to ensure persistent heart loss if they quit
      if (userStats) {
        const updatedStats = { ...userStats, hearts: newHearts };
        LocalDatabase.saveUserStats(updatedStats);
        setUserStats(updatedStats);
      }
    }
  };

  // Go to next question or finish lesson
  const nextQuestion = () => {
    if (!activeLesson) return;

    // Check if the game is over because of running out of hearts
    if (heartsRemaining <= 0) {
      exitLesson();
      showToast('¡Se te acabaron los corazones! Compra recargas en la Tienda.', 'error');
      setActiveTab('shop');
      return;
    }

    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex < activeLesson.questions.length) {
      // Advance to next question
      setCurrentQuestionIndex(nextIndex);
      
      // Reset interactive state
      setSelectedOption(null);
      setSelectedWordBlocks([]);
      setSelectedPairs({ left: null, right: null });
      setCompletedPairs([]);
      setAnswerChecked(false);
      setIsAnswerCorrect(null);
    } else {
      // Lesson fully completed! Trigger DB complete
      const summaryResult = LocalDatabase.completeLesson(activeLesson.id, heartsRemaining);
      
      setLessonSummary({
        xpEarned: summaryResult.xpEarned,
        gemsEarned: summaryResult.gemsEarned,
        levelUp: summaryResult.levelUp,
        unlockedAchievements: summaryResult.unlockedAchievements,
      });
      setLessonFinished(true);

      // Refresh DB values on complete
      loadDatabaseState();

      if (summaryResult.levelUp) {
        showToast('¡FELICIDADES! ¡Subiste de Nivel!', 'success');
      }
      if (summaryResult.unlockedAchievements.length > 0) {
        summaryResult.unlockedAchievements.forEach((ach) => {
          showToast(`🏆 Logro desbloqueado: ${ach.title}`, 'success');
        });
      }
    }
  };

  return {
    activeTab,
    setActiveTab,
    userStats,
    units,
    achievements,
    storeItems,
    toastMessage,
    showToast,
    
    // Active Lesson states
    activeLesson,
    currentQuestionIndex,
    heartsRemaining,
    correctCount,
    wrongCount,
    lessonFinished,
    lessonSummary,
    
    // Card interaction states
    selectedOption,
    selectedWordBlocks,
    selectedPairs,
    completedPairs,
    failedPairAttempt,
    answerChecked,
    isAnswerCorrect,
    
    // Functions
    startLesson,
    exitLesson,
    handleSelectOption,
    handleTapWordBlock,
    handlePairSelection,
    checkAnswer,
    nextQuestion,
    
    // Shop & Profile functions
    buyStoreItem,
    equipAvatar,
    equipTheme,
    resetAllProgress,
  };
}
