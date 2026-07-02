/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserStats, Achievement, Unit, StoreItem, Lesson, Question } from './types';

// Storage keys mimicking Database Tables
const KEYS = {
  USER_STATS: 'lingoquest_user_stats_v1',
  ACHIEVEMENTS: 'lingoquest_achievements_v1',
  UNITS: 'lingoquest_units_v1',
  STORE_ITEMS: 'lingoquest_store_items_v1',
  COMPLETED_LESSONS: 'lingoquest_completed_lessons_v1',
};

// Seeding standard assets/curriculum for English/Spanish Learning
const DEFAULT_UNITS: Unit[] = [
  {
    id: 'unit-1',
    title: 'Unidad 1: Primeros Contactos',
    subtitle: 'Saludos, comida básica y frases esenciales de supervivencia',
    color: 'bg-emerald-500',
    textColor: 'text-emerald-500',
    lessons: [
      {
        id: 'lesson-1-1',
        unitId: 'unit-1',
        title: 'Primeros Pasos',
        description: 'Aprende a saludar y presentarte de forma natural.',
        icon: 'message-circle',
        xpReward: 50,
        gemReward: 15,
        isCompleted: false,
        isUnlocked: true,
        questions: [
          {
            id: 'q-1-1-1',
            type: 'multiple-choice',
            prompt: '¿Cómo se dice "Hola, buenas tardes" en inglés?',
            options: ['Hello, good afternoon', 'Hi, good morning', 'Bye, good night', 'Hello, nice to meet you'],
            correctAnswer: 'Hello, good afternoon',
            hint: '"Afternoon" se refiere a la tarde (de 12 p.m. a 6 p.m.)',
            audioSimulated: '/həˈloʊ ɡʊd ˌæftərˈnun/'
          },
          {
            id: 'q-1-1-2',
            type: 'translate',
            prompt: 'Traduce: "I am a student"',
            options: ['Yo', 'estudiante', 'un', 'soy', 'profesor', 'gato'],
            correctAnswer: ['Yo', 'soy', 'un', 'estudiante'],
            hint: '"student" significa estudiante, "I am" es yo soy.'
          },
          {
            id: 'q-1-1-3',
            type: 'pair-matching',
            prompt: 'Empareja los saludos correctos',
            pairs: [
              { left: 'Please', right: 'Por favor' },
              { left: 'Thank you', right: 'Gracias' },
              { left: 'Welcome', right: 'Bienvenido' },
              { left: 'Goodbye', right: 'Adiós' }
            ]
          },
          {
            id: 'q-1-1-4',
            type: 'tap-complete',
            prompt: 'Completa la frase: "My ______ is Alex." (Mi nombre es Alex)',
            options: ['name', 'dog', 'house', 'friend'],
            correctAnswer: 'name',
            hint: '"Name" significa nombre en inglés.'
          }
        ]
      },
      {
        id: 'lesson-1-2',
        unitId: 'unit-1',
        title: 'En la Cafetería',
        description: 'Aprende a ordenar bebidas, comida y pedir la cuenta.',
        icon: 'coffee',
        xpReward: 60,
        gemReward: 20,
        isCompleted: false,
        isUnlocked: false,
        questions: [
          {
            id: 'q-1-2-1',
            type: 'multiple-choice',
            prompt: '¿Qué significa "Could I have a cup of coffee, please?"',
            options: [
              '¿Me podría dar una taza de café, por favor?',
              '¿Quiero comprar una manzana barata?',
              '¿Dónde venden té caliente?',
              '¿La cuenta por favor?'
            ],
            correctAnswer: '¿Me podría dar una taza de café, por favor?',
            hint: '"Could I have..." es una forma sumamente educada de pedir algo.',
            audioSimulated: '/kʊd aɪ hæv ə kʌp ʌv ˈkɔfi pliːz/'
          },
          {
            id: 'q-1-2-2',
            type: 'translate',
            prompt: 'Traduce: "The bill, please"',
            options: ['La', 'cafetería', 'cuenta', 'por', 'favor', 'del', 'pan'],
            correctAnswer: ['La', 'cuenta', 'por', 'favor'],
            hint: '"Bill" es la factura o cuenta en el restaurante.'
          },
          {
            id: 'q-1-2-3',
            type: 'pair-matching',
            prompt: 'Empareja los alimentos con su traducción',
            pairs: [
              { left: 'Bread', right: 'Pan' },
              { left: 'Water', right: 'Agua' },
              { left: 'Milk', right: 'Leche' },
              { left: 'Cheese', right: 'Queso' }
            ]
          },
          {
            id: 'q-1-2-4',
            type: 'tap-complete',
            prompt: 'Completa: "I want to pay with credit ______."',
            options: ['card', 'money', 'cash', 'paper'],
            correctAnswer: 'card',
            hint: '"Credit card" significa tarjeta de crédito.'
          }
        ]
      },
      {
        id: 'lesson-1-3',
        unitId: 'unit-1',
        title: 'El Refugio',
        description: 'Vocabulario clave sobre el hogar, la familia y objetos comunes.',
        icon: 'home',
        xpReward: 60,
        gemReward: 20,
        isCompleted: false,
        isUnlocked: false,
        questions: [
          {
            id: 'q-1-3-1',
            type: 'multiple-choice',
            prompt: '¿Cómo se dice "Mi hermano vive en una casa grande"?',
            options: [
              'My brother lives in a big house',
              'My sister lives in a small apartment',
              'My mother lives in a garden',
              'My brother works in a store'
            ],
            correctAnswer: 'My brother lives in a big house',
            hint: '"Brother" es hermano, "lives" es vive, y "big house" es casa grande.'
          },
          {
            id: 'q-1-3-2',
            type: 'translate',
            prompt: 'Traduce: "Where is my key?"',
            options: ['¿Dónde', 'está', 'llave?', 'mi', 'teléfono', 'casa'],
            correctAnswer: ['¿Dónde', 'está', 'mi', 'llave?'],
            hint: '"Where" es dónde, y "key" significa llave.'
          },
          {
            id: 'q-1-3-3',
            type: 'pair-matching',
            prompt: 'Empareja los miembros de la familia',
            pairs: [
              { left: 'Father', right: 'Padre' },
              { left: 'Mother', right: 'Madre' },
              { left: 'Son', right: 'Hijo' },
              { left: 'Daughter', right: 'Hija' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'unit-2',
    title: 'Unidad 2: Rumbo Cósmico',
    subtitle: 'Direcciones, viajes, clima y situaciones espaciales de aventura',
    color: 'bg-blue-500',
    textColor: 'text-blue-500',
    lessons: [
      {
        id: 'lesson-2-1',
        unitId: 'unit-2',
        title: '¿Dónde está el Portal?',
        description: 'Pide y comprende indicaciones de ubicación en tus expediciones.',
        icon: 'map',
        xpReward: 70,
        gemReward: 25,
        isCompleted: false,
        isUnlocked: false,
        questions: [
          {
            id: 'q-2-1-1',
            type: 'multiple-choice',
            prompt: '¿Qué significa "Turn left at the next corner"?',
            options: [
              'Gira a la izquierda en la siguiente esquina',
              'Gira a la derecha después del puente',
              'Sigue recto dos calles',
              'El hotel está cruzando la calle'
            ],
            correctAnswer: 'Gira a la izquierda en la siguiente esquina',
            hint: '"Turn left" es doblar a la izquierda, "corner" es esquina.'
          },
          {
            id: 'q-2-1-2',
            type: 'translate',
            prompt: 'Traduce: "Where is the train station?"',
            options: ['¿Dónde', 'está', 'la', 'estación', 'de', 'tren?', 'autobús', 'aeropuerto'],
            correctAnswer: ['¿Dónde', 'está', 'la', 'estación', 'de', 'tren?'],
            hint: '"Train station" es la estación de tren.'
          },
          {
            id: 'q-2-1-3',
            type: 'pair-matching',
            prompt: 'Empareja las direcciones cósmicas',
            pairs: [
              { left: 'Go straight', right: 'Sigue derecho' },
              { left: 'Turn right', right: 'Gira a la derecha' },
              { left: 'Far away', right: 'Muy lejos' },
              { left: 'Near', right: 'Cerca' }
            ]
          },
          {
            id: 'q-2-1-4',
            type: 'tap-complete',
            prompt: 'Completa: "The ticket was very ______." (El boleto fue muy caro)',
            options: ['expensive', 'cheap', 'free', 'slow'],
            correctAnswer: 'expensive',
            hint: '"Expensive" significa costoso/caro.'
          }
        ]
      },
      {
        id: 'lesson-2-2',
        unitId: 'unit-2',
        title: 'Clima Extremo',
        description: 'Comenta las condiciones atmosféricas y comparte tus emociones.',
        icon: 'cloud-lightning',
        xpReward: 80,
        gemReward: 25,
        isCompleted: false,
        isUnlocked: false,
        questions: [
          {
            id: 'q-2-2-1',
            type: 'multiple-choice',
            prompt: '¿Cómo se dice: "Hoy está lluvioso y tengo frío"?',
            options: [
              "It is rainy today and I feel cold",
              "It is sunny today and I feel warm",
              "It is snowing now and I am happy",
              "The sky is blue and I want to sleep"
            ],
            correctAnswer: "It is rainy today and I feel cold",
            hint: '"Rainy" es lluvioso, "cold" es frío.'
          },
          {
            id: 'q-2-2-2',
            type: 'translate',
            prompt: 'Traduce: "The sun is shining"',
            options: ['El', 'sol', 'está', 'brillando', 'luna', 'muy', 'caliente'],
            correctAnswer: ['El', 'sol', 'está', 'brillando'],
            hint: '"Shining" significa brillando.'
          },
          {
            id: 'q-2-2-3',
            type: 'pair-matching',
            prompt: 'Empareja los estados del tiempo',
            pairs: [
              { left: 'Windy', right: 'Ventoso' },
              { left: 'Cloudy', right: 'Nublado' },
              { left: 'Sunny', right: 'Soleado' },
              { left: 'Storm', right: 'Tormenta' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'unit-3',
    title: 'Unidad 3: Secretos Tecnológicos',
    subtitle: 'Conceptos del mundo digital, tecnología y expresiones corporativas',
    color: 'bg-purple-500',
    textColor: 'text-purple-500',
    lessons: [
      {
        id: 'lesson-3-1',
        unitId: 'unit-3',
        title: 'Programando la Nave',
        description: 'Domina los términos sobre tecnología, software y trabajo del futuro.',
        icon: 'cpu',
        xpReward: 90,
        gemReward: 30,
        isCompleted: false,
        isUnlocked: false,
        questions: [
          {
            id: 'q-3-1-1',
            type: 'multiple-choice',
            prompt: '¿Qué significa "Please, back up your files"?',
            options: [
              'Por favor, respalda tus archivos',
              'Por favor, borra tu disco duro',
              'Tu computadora se está actualizando',
              'Necesito comprar un teclado nuevo'
            ],
            correctAnswer: 'Por favor, respalda tus archivos',
            hint: '"Back up" es realizar una copia de respaldo; "files" son archivos.'
          },
          {
            id: 'q-3-1-2',
            type: 'translate',
            prompt: 'Traduce: "My password is secure"',
            options: ['Mi', 'contraseña', 'es', 'segura', 'código', 'fácil', 'larga'],
            correctAnswer: ['Mi', 'contraseña', 'es', 'segura'],
            hint: '"Password" es contraseña, "secure" es segura.'
          },
          {
            id: 'q-3-1-3',
            type: 'pair-matching',
            prompt: 'Empareja los términos informáticos',
            pairs: [
              { left: 'Screen', right: 'Pantalla' },
              { left: 'Network', right: 'Red' },
              { left: 'Database', right: 'Base de datos' },
              { left: 'Keyboard', right: 'Teclado' }
            ]
          },
          {
            id: 'q-3-1-4',
            type: 'tap-complete',
            prompt: 'Completa: "The server is temporarily ______."',
            options: ['offline', 'online', 'fast', 'inside'],
            correctAnswer: 'offline',
            hint: '"Offline" significa fuera de línea.'
          }
        ]
      }
    ]
  }
];

const DEFAULT_STATS: UserStats = {
  xp: 0,
  level: 1,
  streak: 0,
  lastActiveDate: null,
  hearts: 5,
  maxHearts: 5,
  gems: 150, // Comienza con suficientes gemas para comprar en la tienda y probarla!
  unlockedAvatars: ['explorer_owl'],
  activeAvatar: 'explorer_owl',
  unlockedThemes: ['light_classic'],
  activeTheme: 'light_classic',
  streakFreezeActive: false,
  totalLessonsCompleted: 0,
  totalCorrectAnswers: 0,
};

const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-first-steps',
    title: 'Primeros Pasos',
    description: 'Completa tu primera lección con éxito.',
    xpReward: 100,
    gemReward: 25,
    unlocked: false,
    progress: 0,
    target: 1,
    icon: 'compass',
  },
  {
    id: 'ach-flawless',
    title: 'Mente Brillante',
    description: 'Completa una lección sin cometer errores (5 corazones intactos).',
    xpReward: 150,
    gemReward: 35,
    unlocked: false,
    progress: 0,
    target: 1,
    icon: 'zap',
  },
  {
    id: 'ach-gem-collector',
    title: 'Magnate Cósmico',
    description: 'Acumula un total de 300 gemas brillantes.',
    xpReward: 100,
    gemReward: 20,
    unlocked: false,
    progress: 150,
    target: 300,
    icon: 'gem',
  },
  {
    id: 'ach-xp-overlord',
    title: 'Estudiante Supremo',
    description: 'Alcanza un total de 400 puntos de experiencia.',
    xpReward: 200,
    gemReward: 50,
    unlocked: false,
    progress: 0,
    target: 400,
    icon: 'award',
  },
];

const DEFAULT_STORE_ITEMS: StoreItem[] = [
  {
    id: 'item-refill-hearts',
    name: 'Escudo de Corazones',
    description: 'Recarga tus corazones al máximo (5 de 5) de inmediato.',
    cost: 50,
    icon: 'heart',
    type: 'heart',
    purchased: false,
  },
  {
    id: 'item-streak-freeze',
    name: 'Congelador de Racha',
    description: 'Mantiene activa tu racha diaria si olvidas estudiar un día.',
    cost: 100,
    icon: 'snowflake',
    type: 'streak_freeze',
    purchased: false,
  },
  {
    id: 'avatar-astronaut',
    name: 'Astronauta Lingo',
    description: 'Desbloquea este avatar retro de explorador intergaláctico.',
    cost: 120,
    icon: 'rocket',
    type: 'avatar',
    value: 'astronaut_owl',
    purchased: false,
  },
  {
    id: 'avatar-neon-wizard',
    name: 'Sabio Cibernético',
    description: 'Desbloquea el avatar animado de búho hacker futurista.',
    cost: 150,
    icon: 'cpu',
    type: 'avatar',
    value: 'neon_wizard',
    purchased: false,
  },
  {
    id: 'theme-cosmic-dark',
    name: 'Tema Noche Estelar',
    description: 'Transforma la interfaz a un relajante modo oscuro espacial.',
    cost: 200,
    icon: 'moon',
    type: 'theme',
    value: 'cosmic_dark',
    purchased: false,
  },
  {
    id: 'theme-sunset',
    name: 'Atardecer Cálido',
    description: 'Un tema suave con hermosas tonalidades ámbar y coral.',
    cost: 250,
    icon: 'sunset',
    type: 'theme',
    value: 'sunset_warm',
    purchased: false,
  }
];

export class LocalDatabase {
  // Read stats
  static getUserStats(): UserStats {
    const data = localStorage.getItem(KEYS.USER_STATS);
    if (!data) {
      this.saveUserStats(DEFAULT_STATS);
      return DEFAULT_STATS;
    }
    return JSON.parse(data);
  }

  // Save stats
  static saveUserStats(stats: UserStats): void {
    localStorage.setItem(KEYS.USER_STATS, JSON.stringify(stats));
  }

  // Read units and status
  static getUnits(): Unit[] {
    const data = localStorage.getItem(KEYS.UNITS);
    if (!data) {
      this.saveUnits(DEFAULT_UNITS);
      return DEFAULT_UNITS;
    }
    return JSON.parse(data);
  }

  // Save units
  static saveUnits(units: Unit[]): void {
    localStorage.setItem(KEYS.UNITS, JSON.stringify(units));
  }

  // Read achievements
  static getAchievements(): Achievement[] {
    const data = localStorage.getItem(KEYS.ACHIEVEMENTS);
    if (!data) {
      this.saveAchievements(DEFAULT_ACHIEVEMENTS);
      return DEFAULT_ACHIEVEMENTS;
    }
    return JSON.parse(data);
  }

  // Save achievements
  static saveAchievements(achievements: Achievement[]): void {
    localStorage.setItem(KEYS.ACHIEVEMENTS, JSON.stringify(achievements));
  }

  // Read Store Items
  static getStoreItems(): StoreItem[] {
    const data = localStorage.getItem(KEYS.STORE_ITEMS);
    if (!data) {
      this.saveStoreItems(DEFAULT_STORE_ITEMS);
      return DEFAULT_STORE_ITEMS;
    }
    return JSON.parse(data);
  }

  // Save Store Items
  static saveStoreItems(items: StoreItem[]): void {
    localStorage.setItem(KEYS.STORE_ITEMS, JSON.stringify(items));
  }

  // Reset complete database
  static resetDatabase(): void {
    localStorage.removeItem(KEYS.USER_STATS);
    localStorage.removeItem(KEYS.UNITS);
    localStorage.removeItem(KEYS.ACHIEVEMENTS);
    localStorage.removeItem(KEYS.STORE_ITEMS);
    localStorage.removeItem(KEYS.COMPLETED_LESSONS);
    
    this.getUserStats();
    this.getUnits();
    this.getAchievements();
    this.getStoreItems();
  }

  // Atomic database update helper when completing a lesson
  static completeLesson(lessonId: string, heartsRemaining: number): {
    xpEarned: number;
    gemsEarned: number;
    streakUpdated: boolean;
    levelUp: boolean;
    unlockedAchievements: Achievement[];
  } {
    const stats = this.getUserStats();
    const units = this.getUnits();
    const achievements = this.getAchievements();
    const store = this.getStoreItems();

    let targetLesson: Lesson | null = null;
    let unitIndex = -1;
    let lessonIndex = -1;

    // Find the lesson in units structure
    for (let u = 0; u < units.length; u++) {
      const idx = units[u].lessons.findIndex((l) => l.id === lessonId);
      if (idx !== -1) {
        targetLesson = units[u].lessons[idx];
        unitIndex = u;
        lessonIndex = idx;
        break;
      }
    }

    if (!targetLesson) {
      return { xpEarned: 0, gemsEarned: 0, streakUpdated: false, levelUp: false, unlockedAchievements: [] };
    }

    // Determine rewards
    const xpEarned = targetLesson.xpReward;
    const gemsEarned = targetLesson.gemReward + (heartsRemaining === 5 ? 10 : 0); // Perfect bonus

    // 1. Update stats
    const oldXp = stats.xp;
    stats.xp += xpEarned;
    stats.gems += gemsEarned;
    stats.totalLessonsCompleted += 1;
    
    // Level Up validation (every 200 XP is a level)
    const oldLevel = stats.level;
    stats.level = Math.floor(stats.xp / 200) + 1;
    const levelUp = stats.level > oldLevel;

    // Streak validation
    const todayStr = new Date().toISOString().split('T')[0];
    let streakUpdated = false;

    if (stats.lastActiveDate === null) {
      stats.streak = 1;
      streakUpdated = true;
    } else {
      const lastActive = new Date(stats.lastActiveDate);
      const today = new Date(todayStr);
      const diffTime = Math.abs(today.getTime() - lastActive.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        // Consecutive study day!
        stats.streak += 1;
        streakUpdated = true;
      } else if (diffDays > 1) {
        // Streak broken, unless streak freeze is active
        if (stats.streakFreezeActive) {
          stats.streakFreezeActive = false; // consume freeze
          // retain same streak
        } else {
          stats.streak = 1; // resets to 1 today
        }
        streakUpdated = true;
      }
    }
    stats.lastActiveDate = todayStr;

    // Restore hearts partially to reward completing lessons (adds 1 heart up to max)
    if (stats.hearts < stats.maxHearts) {
      stats.hearts = Math.min(stats.maxHearts, stats.hearts + 1);
    }

    // 2. Mark lesson as completed and unlock the NEXT lesson
    targetLesson.isCompleted = true;
    units[unitIndex].lessons[lessonIndex] = targetLesson;

    // Unlock next lesson in same unit or next unit
    if (lessonIndex + 1 < units[unitIndex].lessons.length) {
      units[unitIndex].lessons[lessonIndex + 1].isUnlocked = true;
    } else if (unitIndex + 1 < units.length) {
      // Unlock first lesson of next unit
      units[unitIndex + 1].lessons[0].isUnlocked = true;
    }

    // 3. Update Achievements
    const unlockedAchievements: Achievement[] = [];
    
    achievements.forEach((ach) => {
      if (ach.unlocked) return;

      if (ach.id === 'ach-first-steps') {
        ach.progress = 1;
        if (ach.progress >= ach.target) {
          ach.unlocked = true;
          unlockedAchievements.push(ach);
          stats.xp += ach.xpReward;
          stats.gems += ach.gemReward;
        }
      }

      if (ach.id === 'ach-flawless' && heartsRemaining === 5) {
        ach.progress = 1;
        if (ach.progress >= ach.target) {
          ach.unlocked = true;
          unlockedAchievements.push(ach);
          stats.xp += ach.xpReward;
          stats.gems += ach.gemReward;
        }
      }

      if (ach.id === 'ach-gem-collector') {
        ach.progress = stats.gems;
        if (ach.progress >= ach.target) {
          ach.unlocked = true;
          unlockedAchievements.push(ach);
          stats.xp += ach.xpReward;
          stats.gems += ach.gemReward;
        }
      }

      if (ach.id === 'ach-xp-overlord') {
        ach.progress = stats.xp;
        if (ach.progress >= ach.target) {
          ach.unlocked = true;
          unlockedAchievements.push(ach);
          stats.xp += ach.xpReward;
          stats.gems += ach.gemReward;
        }
      }
    });

    // Save everything
    this.saveUserStats(stats);
    this.saveUnits(units);
    this.saveAchievements(achievements);

    return {
      xpEarned,
      gemsEarned,
      streakUpdated,
      levelUp,
      unlockedAchievements,
    };
  }

  // Handle a purchase in the shop
  static buyItem(itemId: string): { success: boolean; message: string; stats: UserStats } {
    const stats = this.getUserStats();
    const store = this.getStoreItems();
    const itemIdx = store.findIndex((i) => i.id === itemId);

    if (itemIdx === -1) {
      return { success: false, message: 'Artículo no encontrado.', stats };
    }

    const item = store[itemIdx];

    if (item.type !== 'heart' && item.purchased) {
      return { success: false, message: 'Ya has adquirido este artículo.', stats };
    }

    if (stats.gems < item.cost) {
      return { success: false, message: 'Gemas insuficientes. ¡Sigue completando lecciones!', stats };
    }

    // Process transaction based on type
    let success = false;
    let message = '';

    if (item.type === 'heart') {
      if (stats.hearts >= stats.maxHearts) {
        return { success: false, message: 'Tus corazones ya están al máximo.', stats };
      }
      stats.gems -= item.cost;
      stats.hearts = stats.maxHearts;
      success = true;
      message = '¡Corazones recargados al máximo!';
    } else if (item.type === 'streak_freeze') {
      if (stats.streakFreezeActive) {
        return { success: false, message: 'Ya tienes un Congelador de Racha activo.', stats };
      }
      stats.gems -= item.cost;
      stats.streakFreezeActive = true;
      item.purchased = true;
      success = true;
      message = '¡Congelador de Racha activado para tu próximo día libre!';
    } else if (item.type === 'avatar') {
      stats.gems -= item.cost;
      item.purchased = true;
      if (item.value && !stats.unlockedAvatars.includes(item.value)) {
        stats.unlockedAvatars.push(item.value);
      }
      success = true;
      message = `¡Avatar "${item.name}" desbloqueado! Puedes equiparlo en tu perfil.`;
    } else if (item.type === 'theme') {
      stats.gems -= item.cost;
      item.purchased = true;
      if (item.value && !stats.unlockedThemes.includes(item.value)) {
        stats.unlockedThemes.push(item.value);
      }
      success = true;
      message = `¡Tema "${item.name}" adquirido! Equipado automáticamente en la interfaz.`;
      if (item.value) {
        stats.activeTheme = item.value;
      }
    }

    if (success) {
      store[itemIdx] = item;
      this.saveStoreItems(store);
      this.saveUserStats(stats);
    }

    return { success, message, stats };
  }
}
