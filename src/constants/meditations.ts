import { TranslationKey } from './i18n';

export interface Meditation {
  id: string;
  titleKey: TranslationKey;
  durationKey: TranslationKey;
  categoryKey: TranslationKey;
  image: string;
  backgroundImage: string;
  isPremium: boolean;
}

export const MEDITATIONS: Meditation[] = [
  {
    id: '1',
    titleKey: 'medMorning',
    durationKey: 'dur10',
    categoryKey: 'catMorning',
    image: '🌅',
    backgroundImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&h=450&fit=crop',
    isPremium: false,
  },
  {
    id: '2',
    titleKey: 'medBreathing',
    durationKey: 'dur15',
    categoryKey: 'catBreathing',
    image: '🌬️',
    backgroundImage: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&h=450&fit=crop',
    isPremium: false,
  },
  {
    id: '3',
    titleKey: 'medStress',
    durationKey: 'dur20',
    categoryKey: 'catRelax',
    image: '🧘',
    backgroundImage: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?w=800&h=450&fit=crop',
    isPremium: true,
  },
  {
    id: '4',
    titleKey: 'medFocus',
    durationKey: 'dur15',
    categoryKey: 'catFocus',
    image: '🎯',
    backgroundImage: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=450&fit=crop',
    isPremium: true,
  },
  {
    id: '5',
    titleKey: 'medSleep',
    durationKey: 'dur30',
    categoryKey: 'catSleep',
    image: '🌙',
    backgroundImage: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=800&h=450&fit=crop',
    isPremium: true,
  },
  {
    id: '6',
    titleKey: 'medGratitude',
    durationKey: 'dur10',
    categoryKey: 'catGratitude',
    image: '🙏',
    backgroundImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=450&fit=crop',
    isPremium: true,
  },
  {
    id: '7',
    titleKey: 'medBodyScan',
    durationKey: 'dur20',
    categoryKey: 'catRelax',
    image: '🫧',
    backgroundImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=450&fit=crop',
    isPremium: true,
  },
  {
    id: '8',
    titleKey: 'medSelfLove',
    durationKey: 'dur15',
    categoryKey: 'catGratitude',
    image: '💖',
    backgroundImage: 'https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=800&h=450&fit=crop',
    isPremium: false,
  },
  {
    id: '9',
    titleKey: 'medEnergy',
    durationKey: 'dur5',
    categoryKey: 'catMorning',
    image: '⚡',
    backgroundImage: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&h=450&fit=crop',
    isPremium: true,
  },
  {
    id: '10',
    titleKey: 'medAnxiety',
    durationKey: 'dur25',
    categoryKey: 'catBreathing',
    image: '🌊',
    backgroundImage: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800&h=450&fit=crop',
    isPremium: true,
  },
];

/** Get the next meditation (cyclic), skipping premium if not subscribed */
export function getNextInFilter(currentId: string, filter: string, isSubscribed = true): Meditation | null {
  const list = filter === 'all'
    ? MEDITATIONS
    : MEDITATIONS.filter((m) => m.categoryKey === filter);
  const idx = list.findIndex((m) => m.id === currentId);
  if (idx === -1) return null;

  for (let i = 1; i < list.length; i++) {
    const next = list[(idx + i) % list.length];
    if (isSubscribed || !next.isPremium) return next;
  }
  return null;
}
