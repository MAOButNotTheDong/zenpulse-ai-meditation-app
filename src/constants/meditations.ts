import { TranslationKey } from './i18n';

export interface Meditation {
  id: string;
  titleKey: TranslationKey;
  durationKey: TranslationKey;
  categoryKey: TranslationKey;
  image: string;
  isPremium: boolean;
}

export const MEDITATIONS: Meditation[] = [
  {
    id: '1',
    titleKey: 'medMorning',
    durationKey: 'dur10',
    categoryKey: 'catMorning',
    image: '🌅',
    isPremium: false,
  },
  {
    id: '2',
    titleKey: 'medBreathing',
    durationKey: 'dur15',
    categoryKey: 'catBreathing',
    image: '🌬️',
    isPremium: false,
  },
  {
    id: '3',
    titleKey: 'medStress',
    durationKey: 'dur20',
    categoryKey: 'catRelax',
    image: '🧘',
    isPremium: true,
  },
  {
    id: '4',
    titleKey: 'medFocus',
    durationKey: 'dur15',
    categoryKey: 'catFocus',
    image: '🎯',
    isPremium: true,
  },
  {
    id: '5',
    titleKey: 'medSleep',
    durationKey: 'dur30',
    categoryKey: 'catSleep',
    image: '🌙',
    isPremium: true,
  },
  {
    id: '6',
    titleKey: 'medGratitude',
    durationKey: 'dur10',
    categoryKey: 'catGratitude',
    image: '🙏',
    isPremium: true,
  },
];
