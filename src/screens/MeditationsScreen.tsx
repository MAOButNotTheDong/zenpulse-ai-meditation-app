import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSubscription } from '../context/SubscriptionContext';
import { useLanguage } from '../context/LanguageContext';
import { MEDITATIONS, Meditation } from '../constants/meditations';
import { COLORS, SPACING, FONT_SIZES } from '../constants/theme';
import AiMoodSection from '../components/AiMoodSection';

const { width } = Dimensions.get('window');
const CARD_GAP = SPACING.md;
const CARD_WIDTH = (width - SPACING.lg * 2 - CARD_GAP) / 2;

interface Props {
  navigation: any;
}

const MeditationsScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { isSubscribed } = useSubscription();
  const { t } = useLanguage();

  const handleCardPress = (item: Meditation) => {
    if (item.isPremium && !isSubscribed) {
      navigation.navigate('Paywall');
    }
  };

  const renderCard = (item: Meditation) => {
    const isLocked = item.isPremium && !isSubscribed;

    return (
      <TouchableOpacity
        key={item.id}
        activeOpacity={isLocked ? 0.6 : 0.8}
        onPress={() => handleCardPress(item)}
        style={styles.cardWrapper}
      >
        <View style={[styles.card, isLocked && styles.cardLocked]}>
          <LinearGradient
            colors={
              isLocked
                ? ['rgba(40,30,60,0.8)', 'rgba(30,22,50,0.9)']
                : ['rgba(45,32,87,0.6)', 'rgba(35,24,69,0.8)']
            }
            style={[StyleSheet.absoluteFill, { borderRadius: 20 }]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0.5, y: 1 }}
          />

          {/* Emoji image */}
          <View style={[styles.imageContainer, isLocked && styles.imageContainerLocked]}>
            <Text style={styles.emoji}>{item.image}</Text>
            {isLocked && (
              <View style={styles.lockOverlay}>
                <MaterialCommunityIcons name="lock" size={24} color={COLORS.white} />
              </View>
            )}
          </View>

          {/* Info */}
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

          {/* Category badge */}
          <View style={[styles.categoryBadge, isLocked && styles.categoryBadgeLocked]}>
            <Text style={[styles.categoryText, isLocked && styles.textLocked]}>
              {t(item.categoryKey)}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient
        colors={['#0f0520', '#1a0a3e', '#1e1245']}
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

        {/* Meditation Grid */}
        {(() => {
          const rows: Meditation[][] = [];
          for (let i = 0; i < MEDITATIONS.length; i += 2) {
            rows.push(MEDITATIONS.slice(i, i + 2));
          }
          return rows.map((row, rowIndex) => (
            <View key={rowIndex} style={styles.row}>
              {row.map((item) => renderCard(item))}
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
    minHeight: 190,
    borderWidth: 1,
    borderColor: 'rgba(139,92,246,0.2)',
    overflow: 'hidden',
  },
  cardLocked: {
    borderColor: 'rgba(107,114,128,0.2)',
  },
  imageContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(124,58,237,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  imageContainerLocked: {
    backgroundColor: 'rgba(107,114,128,0.15)',
  },
  emoji: {
    fontSize: 28,
  },
  lockOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: SPACING.xs,
    lineHeight: 22,
  },
  textLocked: {
    color: COLORS.locked,
  },
  cardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: SPACING.sm,
  },
  cardDuration: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(124,58,237,0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  categoryBadgeLocked: {
    backgroundColor: 'rgba(107,114,128,0.1)',
  },
  categoryText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
});

export default MeditationsScreen;
