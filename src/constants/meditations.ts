export interface Meditation {
  id: string;
  title: string;
  duration: string;
  image: string;
  isPremium: boolean;
  category: string;
}

export const MEDITATIONS: Meditation[] = [
  {
    id: '1',
    title: 'Утреннее пробуждение',
    duration: '10 мин',
    image: '🌅',
    isPremium: false,
    category: 'Утро',
  },
  {
    id: '2',
    title: 'Глубокое дыхание',
    duration: '15 мин',
    image: '🌬️',
    isPremium: false,
    category: 'Дыхание',
  },
  {
    id: '3',
    title: 'Снятие стресса',
    duration: '20 мин',
    image: '🧘',
    isPremium: true,
    category: 'Релакс',
  },
  {
    id: '4',
    title: 'Фокус и концентрация',
    duration: '15 мин',
    image: '🎯',
    isPremium: true,
    category: 'Фокус',
  },
  {
    id: '5',
    title: 'Сон и расслабление',
    duration: '30 мин',
    image: '🌙',
    isPremium: true,
    category: 'Сон',
  },
  {
    id: '6',
    title: 'Благодарность',
    duration: '10 мин',
    image: '🙏',
    isPremium: true,
    category: 'Благодарность',
  },
];
