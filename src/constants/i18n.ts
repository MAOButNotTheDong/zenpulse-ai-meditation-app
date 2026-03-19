export type Language = 'ru' | 'en';

const translations = {
  ru: {
    // Paywall
    paywallTitle: 'ZenPulse Premium',
    paywallSubtitle: 'Откройте путь к внутренней гармонии',
    benefitUnlimited: 'Безлимитные медитации',
    benefitUnlimitedDesc: 'Доступ ко всем сессиям без ограничений',
    benefitAI: 'AI Настрой дня',
    benefitAIDesc: 'Персональные аффирмации от ИИ',
    benefitSleep: 'Медитации для сна',
    benefitSleepDesc: 'Засыпайте быстрее с нашими программами',
    benefitProgress: 'Трекер прогресса',
    benefitProgressDesc: 'Отслеживайте свой путь к гармонии',
    planYearly: 'Годовой',
    planMonthly: 'Месячный',
    planYearlyPrice: '2 990 ₽',
    planYearlyPeriod: ' / год',
    planYearlyMonthly: '≈ 249 ₽/мес',
    planMonthlyPrice: '449 ₽',
    planMonthlyPeriod: ' / мес',
    saveBadge: 'ВЫГОДНО -40%',
    ctaButton: 'Попробовать бесплатно',
    ctaSubtext: '7 дней бесплатно, затем по подписке',
    footerCancel: 'Отмена в любое время • Безопасная оплата',
    footerTerms: 'Условия',
    footerPrivacy: 'Конфиденциальность',

    // Meditations
    meditationsTitle: 'Медитации',
    meditationsWip: 'Экран в разработке...',
    locked: 'Заблокировано',
    unlockWith: 'Доступно в Premium',

    // Meditation items
    medMorning: 'Утреннее пробуждение',
    medBreathing: 'Глубокое дыхание',
    medStress: 'Снятие стресса',
    medFocus: 'Фокус и концентрация',
    medSleep: 'Сон и расслабление',
    medGratitude: 'Благодарность',
    medBodyScan: 'Сканирование тела',
    medSelfLove: 'Любовь к себе',
    medEnergy: 'Заряд энергии',
    medAnxiety: 'Снятие тревоги',

    // Categories
    catAll: 'Все',
    catMorning: 'Утро',
    catBreathing: 'Дыхание',
    catRelax: 'Релакс',
    catFocus: 'Фокус',
    catSleep: 'Сон',
    catGratitude: 'Благодарность',

    // Durations
    dur5: '5 мин',
    dur10: '10 мин',
    dur15: '15 мин',
    dur20: '20 мин',
    dur25: '25 мин',
    dur30: '30 мин',

    // AI
    aiTitle: 'AI Настрой дня',
    aiChooseMood: 'Как вы себя чувствуете?',
    aiGenerate: 'Получить аффирмацию',
    aiLoading: 'Генерируем...',
    aiMeditation: 'Мини-медитация',
    aiTryAgain: 'Попробовать снова',
    moodHappy: 'Радостно',
    moodNeutral: 'Спокойно',
    moodSad: 'Грустно',

    // Player
    playerStart: 'Начать',
    playerPause: 'Пауза',
    playerResume: 'Продолжить',

    // General
    language: 'Язык',
  },
  en: {
    // Paywall
    paywallTitle: 'ZenPulse Premium',
    paywallSubtitle: 'Unlock the path to inner harmony',
    benefitUnlimited: 'Unlimited Meditations',
    benefitUnlimitedDesc: 'Access all sessions without limits',
    benefitAI: 'AI Daily Mood',
    benefitAIDesc: 'Personalized AI-powered affirmations',
    benefitSleep: 'Sleep Meditations',
    benefitSleepDesc: 'Fall asleep faster with our programs',
    benefitProgress: 'Progress Tracker',
    benefitProgressDesc: 'Track your journey to harmony',
    planYearly: 'Yearly',
    planMonthly: 'Monthly',
    planYearlyPrice: '$29.99',
    planYearlyPeriod: ' / year',
    planYearlyMonthly: '≈ $2.49/mo',
    planMonthlyPrice: '$4.99',
    planMonthlyPeriod: ' / mo',
    saveBadge: 'SAVE 40%',
    ctaButton: 'Try for Free',
    ctaSubtext: '7 days free, then subscription',
    footerCancel: 'Cancel anytime • Secure payment',
    footerTerms: 'Terms',
    footerPrivacy: 'Privacy',

    // Meditations
    meditationsTitle: 'Meditations',
    meditationsWip: 'Screen in development...',
    locked: 'Locked',
    unlockWith: 'Available in Premium',

    // Meditation items
    medMorning: 'Morning Awakening',
    medBreathing: 'Deep Breathing',
    medStress: 'Stress Relief',
    medFocus: 'Focus & Concentration',
    medSleep: 'Sleep & Relaxation',
    medGratitude: 'Gratitude',
    medBodyScan: 'Body Scan',
    medSelfLove: 'Self-Love',
    medEnergy: 'Energy Boost',
    medAnxiety: 'Anxiety Relief',

    // Categories
    catAll: 'All',
    catMorning: 'Morning',
    catBreathing: 'Breathing',
    catRelax: 'Relax',
    catFocus: 'Focus',
    catSleep: 'Sleep',
    catGratitude: 'Gratitude',

    // Durations
    dur5: '5 min',
    dur10: '10 min',
    dur15: '15 min',
    dur20: '20 min',
    dur25: '25 min',
    dur30: '30 min',

    // AI
    aiTitle: 'AI Daily Mood',
    aiChooseMood: 'How are you feeling?',
    aiGenerate: 'Get Affirmation',
    aiLoading: 'Generating...',
    aiMeditation: 'Mini Meditation',
    aiTryAgain: 'Try Again',
    moodHappy: 'Happy',
    moodNeutral: 'Calm',
    moodSad: 'Sad',

    // Player
    playerStart: 'Start',
    playerPause: 'Pause',
    playerResume: 'Resume',

    // General
    language: 'Language',
  },
} as const;

export type TranslationKey = keyof typeof translations.ru;

export default translations;
