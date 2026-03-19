import React, { useState, useMemo, useRef, useCallback, memo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  LayoutChangeEvent,
  ImageBackground,
  ImageErrorEventData,
  NativeSyntheticEvent,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSubscription } from '../context/SubscriptionContext';
import { useLanguage } from '../context/LanguageContext';
import { MEDITATIONS, Meditation } from '../constants/meditations';
import { TranslationKey } from '../constants/i18n';
import { COLORS, SPACING, FONT_SIZES } from '../constants/theme';
import AiMoodSection from '../components/AiMoodSection';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

const { width } = Dimensions.get('window');
const CARD_GAP = SPACING.md;
const CARD_WIDTH = (width - SPACING.lg * 2 - CARD_GAP) / 2;

const MeditationCard = memo(({ item, isLocked, onPress, t }: {
  item: Meditation;
  isLocked: boolean;
  onPress: () => void;
  t: (key: TranslationKey) => string;
}) => {
  const handleImageError = useCallback(
    (_e: NativeSyntheticEvent<ImageErrorEventData>) => {
      // Silently handle - gradient overlay still shows content
    },
    [],
  );

  return (
    <TouchableOpacity
      activeOpacity={isLocked ? 0.6 : 0.8}
      onPress={onPress}
      style={styles.cardWrapper}
    >
      <ImageBackground
        source={{ uri: item.backgroundImage }}
        style={[styles.card, isLocked && styles.cardLocked]}
        imageStyle={styles.cardImage}
        onError={handleImageError}
      >
        <LinearGradient
          colors={
            isLocked
              ? ['rgba(20,15,35,0.85)', 'rgba(15,10,30,0.95)']
              : ['rgba(15,5,32,0.4)', 'rgba(15,5,32,0.85)']
          }
          style={[StyleSheet.absoluteFill, { borderRadius: 20 }]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        />
        <Text style={styles.emoji}>{item.image}</Text>
        {isLocked && (
          <View style={styles.lockBadge}>
            <MaterialCommunityIcons name="lock" size={14} color={COLORS.white} />
          </View>
        )}
        <Text
          style={[styles.cardTitle, isLocked && styles.textLocked]}
          numberOfLines={2}
        >
          {t(item.titleKey)}
        </Text>
        <View style={styles.cardMeta}>
          <MaterialCommunityIcons
            name="clock-outline"
            size={14}
            color={isLocked ? COLORS.locked : COLORS.textMuted}
          />
          <Text style={[styles.cardDuration, isLocked && styles.textLocked]}>
            {t(item.durationKey)}
          </Text>
        </View>
        <View style={[styles.categoryBadge, isLocked && styles.categoryBadgeLocked]}>
          <Text style={[styles.categoryText, isLocked && styles.textLocked]}>
            {t(item.categoryKey)}
          </Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
});

const CATEGORIES: { key: TranslationKey | 'all'; labelKey: TranslationKey }[] = [
  { key: 'all', labelKey: 'catAll' },
  { key: 'catMorning', labelKey: 'catMorning' },
  { key: 'catBreathing', labelKey: 'catBreathing' },
  { key: 'catRelax', labelKey: 'catRelax' },
  { key: 'catFocus', labelKey: 'catFocus' },
  { key: 'catSleep', labelKey: 'catSleep' },
  { key: 'catGratitude', labelKey: 'catGratitude' },
];

type Props = NativeStackScreenProps<RootStackParamList, 'Main'>;

const MeditationsScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { isSubscribed } = useSubscription();
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<TranslationKey | 'all'>('all');
  const filterScrollRef = useRef<ScrollView>(null);
  const chipLayouts = useRef<Record<string, { x: number; width: number }>>({});

  const handleFilterPress = useCallback(
    (key: TranslationKey | 'all') => {
      setActiveCategory(key);
      const layout = chipLayouts.current[key];
      if (layout && filterScrollRef.current) {
        const scrollX = layout.x - (width - SPACING.lg * 2) / 2 + layout.width / 2;
        filterScrollRef.current.scrollTo({ x: Math.max(0, scrollX), animated: true });
      }
    },
    [],
  );

  const handleChipLayout = useCallback(
    (key: string, e: LayoutChangeEvent) => {
      chipLayouts.current[key] = { x: e.nativeEvent.layout.x, width: e.nativeEvent.layout.width };
    },
    [],
  );

  const filteredMeditations = useMemo(
    () =>
      activeCategory === 'all'
        ? MEDITATIONS
        : MEDITATIONS.filter((m) => m.categoryKey === activeCategory),
    [activeCategory],
  );

  const handleCardPress = (item: Meditation) => {
    if (item.isPremium && !isSubscribed) {
      navigation.navigate('Paywall');
      return;
    }
    navigation.navigate('Player', {
      meditationId: item.id,
      filter: activeCategory,
    });
  };

  const cardPressHandlers = useMemo(
    () => Object.fromEntries(MEDITATIONS.map((m) => [m.id, () => handleCardPress(m)])),
    [isSubscribed, activeCategory],
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient
        colors={['#0f0520', '#1a0a3e', '#0f0a1e']}
        style={StyleSheet.absoluteFill}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + SPACING.md }]}>
        <View>
          <Text style={styles.greeting}>ZenPulse</Text>
          <Text style={styles.title}>{t('meditationsTitle')}</Text>
        </View>
        {!isSubscribed && (
          <TouchableOpacity
            style={styles.premiumBadge}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('Paywall')}
          >
            <MaterialCommunityIcons name="crown" size={16} color={COLORS.gold} />
            <Text style={styles.premiumText}>Premium</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Content */}
      <ScrollView
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + SPACING.lg },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* AI Mood Section */}
        <AiMoodSection />

        {/* Category Filter */}
        <ScrollView
          ref={filterScrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
          style={styles.filterScroll}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.key}
              activeOpacity={0.7}
              onPress={() => handleFilterPress(cat.key)}
              onLayout={(e) => handleChipLayout(cat.key, e)}
              style={[
                styles.filterChip,
                activeCategory === cat.key && styles.filterChipActive,
              ]}
            >
              <Text
                style={[
                  styles.filterChipText,
                  activeCategory === cat.key && styles.filterChipTextActive,
                ]}
              >
                {t(cat.labelKey)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Meditation Grid */}
        {(() => {
          const rows: Meditation[][] = [];
          for (let i = 0; i < filteredMeditations.length; i += 2) {
            rows.push(filteredMeditations.slice(i, i + 2));
          }
          return rows.map((row) => (
            <View key={row.map((m) => m.id).join('-')} style={styles.row}>
              {row.map((item) => (
                <MeditationCard
                  key={item.id}
                  item={item}
                  isLocked={item.isPremium && !isSubscribed}
                  onPress={cardPressHandlers[item.id]}
                  t={t}
                />
              ))}
              {row.length === 1 && <View style={styles.cardWrapper} />}
            </View>
          ));
        })()}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  greeting: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primaryLight,
    fontWeight: '600',
    marginBottom: 2,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '800',
    color: COLORS.white,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(251,191,36,0.15)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(251,191,36,0.3)',
  },
  premiumText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.gold,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    flexGrow: 1,
  },
  filterScroll: {
    flexGrow: 0,
    marginBottom: SPACING.md,
  },
  filterRow: {
    gap: SPACING.sm,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(35,24,69,0.5)',
    borderWidth: 1,
    borderColor: 'rgba(139,92,246,0.15)',
  },
  filterChipActive: {
    backgroundColor: 'rgba(124,58,237,0.3)',
    borderColor: COLORS.primary,
  },
  filterChipText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  filterChipTextActive: {
    color: COLORS.primaryLight,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: CARD_GAP,
  },
  cardWrapper: {
    width: CARD_WIDTH,
  },
  card: {
    borderRadius: 20,
    padding: SPACING.md,
    minHeight: 200,
    borderWidth: 1,
    borderColor: 'rgba(139,92,246,0.2)',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardLocked: {
    borderColor: 'rgba(107,114,128,0.2)',
  },
  cardImage: {
    borderRadius: 20,
  },
  emoji: {
    fontSize: 32,
    marginBottom: SPACING.xs,
  },
  lockBadge: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.white,
    lineHeight: 22,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  textLocked: {
    color: COLORS.locked,
  },
  cardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  cardDuration: {
    fontSize: FONT_SIZES.xs,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  categoryBadge: {
    alignSelf: 'center',
    backgroundColor: 'rgba(124,58,237,0.35)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  categoryBadgeLocked: {
    backgroundColor: 'rgba(107,114,128,0.2)',
  },
  categoryText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.white,
    fontWeight: '600',
  },
});

export default MeditationsScreen;
