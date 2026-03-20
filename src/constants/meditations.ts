import { TranslationKey } from './i18n';
import { ImageSourcePropType } from 'react-native';

export interface Meditation {
  id: string;
  titleKey: TranslationKey;
  durationKey: TranslationKey;
  categoryKey: TranslationKey;
  image: string;
  backgroundImage: ImageSourcePropType;
  isPremium: boolean;
}

export const MEDITATIONS: Meditation[] = [
  {
    id: '1',
    titleKey: 'medMorning',
    durationKey: 'dur10',
    categoryKey: 'catMorning',
    image: '🌅',
    backgroundImage: require('../../assets/meditations/morning.jpg'),
    isPremium: false,
  },
  {
    id: '2',
    titleKey: 'medBreathing',
    durationKey: 'dur15',
    categoryKey: 'catBreathing',
    image: '🌬️',
    backgroundImage: require('../../assets/meditations/breathing.jpg'),
    isPremium: false,
  },
  {
    id: '3',
    titleKey: 'medStress',
    durationKey: 'dur20',
    categoryKey: 'catRelax',
    image: '🧘',
    backgroundImage: require('../../assets/meditations/stress.jpg'),
    isPremium: true,
  },
  {
    id: '4',
    titleKey: 'medFocus',
    durationKey: 'dur15',
    categoryKey: 'catFocus',
    image: '🎯',
    backgroundImage: require('../../assets/meditations/focus.jpg'),
    isPremium: true,
  },
  {
    id: '5',
    titleKey: 'medSleep',
    durationKey: 'dur30',
    categoryKey: 'catSleep',
    image: '🌙',
    backgroundImage: require('../../assets/meditations/sleep.jpg'),
    isPremium: true,
  },
  {
    id: '6',
    titleKey: 'medGratitude',
    durationKey: 'dur10',
    categoryKey: 'catGratitude',
    image: '🙏',
    backgroundImage: require('../../assets/meditations/gratitude.jpg'),
    isPremium: true,
  },
  {
    id: '7',
    titleKey: 'medBodyScan',
    durationKey: 'dur20',
    categoryKey: 'catRelax',
    image: '🫧',
    backgroundImage: require('../../assets/meditations/bodyscan.jpg'),
    isPremium: true,
  },
  {
    id: '8',
    titleKey: 'medSelfLove',
    durationKey: 'dur15',
    categoryKey: 'catGratitude',
    image: '💖',
    backgroundImage: require('../../assets/meditations/selflove.jpg'),
    isPremium: false,
  },
  {
    id: '9',
    titleKey: 'medEnergy',
    durationKey: 'dur5',
    categoryKey: 'catMorning',
    image: '⚡',
    backgroundImage: require('../../assets/meditations/energy.jpg'),
    isPremium: true,
  },
  {
    id: '10',
    titleKey: 'medAnxiety',
    durationKey: 'dur25',
    categoryKey: 'catBreathing',
    image: '🌊',
    backgroundImage: require('../../assets/meditations/anxiety.jpg'),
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
