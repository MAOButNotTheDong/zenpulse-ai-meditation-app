import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import affirmations, { Mood } from '../constants/affirmations';
import { COLORS, SPACING, FONT_SIZES } from '../constants/theme';

const MOODS: { key: Mood; emoji: string; labelKey: 'moodHappy' | 'moodNeutral' | 'moodSad' }[] = [
  { key: 'happy', emoji: '😊', labelKey: 'moodHappy' },
  { key: 'neutral', emoji: '😐', labelKey: 'moodNeutral' },
  { key: 'sad', emoji: '😔', labelKey: 'moodSad' },
];

const AiMoodSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ text: string; meditation: string } | null>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastIndexRef = useRef<number>(-1);

  const animateIn = useCallback(() => {
    fadeAnim.setValue(0);
    slideAnim.setValue(30);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const handleMoodSelect = (mood: Mood) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setSelectedMood(mood);
    setResult(null);
    setIsLoading(true);

    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      const lang = language === 'ru' ? 'ru' : 'en';
      const pool = affirmations[lang][mood];
      let randomIndex = Math.floor(Math.random() * pool.length);
      if (pool.length > 1 && randomIndex === lastIndexRef.current) {
        randomIndex = (randomIndex + 1) % pool.length;
      }
      lastIndexRef.current = randomIndex;
      setResult(pool[randomIndex]);
      setIsLoading(false);
      animateIn();
    }, 1500);
  };

  const handleTryAgain = () => {
    if (selectedMood) {
      handleMoodSelect(selectedMood);
    }
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <LinearGradient
          colors={['#7c3aed', '#6366f1']}
          style={styles.headerIcon}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <MaterialCommunityIcons name="head-snowflake-outline" size={20} color={COLORS.white} />
        </LinearGradient>
        <View>
          <Text style={styles.title}>{t('aiTitle')}</Text>
          <Text style={styles.subtitle}>{t('aiChooseMood')}</Text>
        </View>
      </View>

      {/* Mood Selector */}
      <View style={styles.moodRow}>
        {MOODS.map((mood) => (
          <TouchableOpacity
            key={mood.key}
            activeOpacity={0.7}
            onPress={() => handleMoodSelect(mood.key)}
            style={[
              styles.moodButton,
              selectedMood === mood.key && styles.moodButtonSelected,
            ]}
          >
            <Text style={styles.moodEmoji}>{mood.emoji}</Text>
            <Text
              style={[
                styles.moodLabel,
                selectedMood === mood.key && styles.moodLabelSelected,
              ]}
            >
              {t(mood.labelKey)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Loading */}
      {isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color={COLORS.primaryLight} />
          <Text style={styles.loadingText}>{t('aiLoading')}</Text>
        </View>
      )}

      {/* Result */}
      {result && !isLoading && (
        <Animated.View
          style={[
            styles.resultContainer,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <LinearGradient
            colors={['rgba(124,58,237,0.15)', 'rgba(99,102,241,0.1)']}
            style={[StyleSheet.absoluteFill, { borderRadius: 16 }]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />

          {/* Affirmation */}
          <Text style={styles.affirmationText}>"{result.text}"</Text>

          {/* Meditation */}
          <View style={styles.meditationBlock}>
            <View style={styles.meditationHeader}>
              <MaterialCommunityIcons name="meditation" size={16} color={COLORS.primaryLight} />
              <Text style={styles.meditationTitle}>{t('aiMeditation')}</Text>
            </View>
            <Text style={styles.meditationText}>{result.meditation}</Text>
          </View>

          {/* Try Again */}
          <TouchableOpacity style={styles.tryAgainButton} onPress={handleTryAgain} activeOpacity={0.7}>
            <MaterialCommunityIcons name="refresh" size={16} color={COLORS.primaryLight} />
            <Text style={styles.tryAgainText}>{t('aiTryAgain')}</Text>
          </TouchableOpacity>
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
    gap: SPACING.sm,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
  subtitle: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    marginTop: 1,
  },
  moodRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  moodButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderRadius: 16,
    backgroundColor: 'rgba(35,24,69,0.5)',
    borderWidth: 1.5,
    borderColor: 'rgba(139,92,246,0.15)',
  },
  moodButtonSelected: {
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(124,58,237,0.2)',
  },
  moodEmoji: {
    fontSize: 32,
    marginBottom: 4,
  },
  moodLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  moodLabelSelected: {
    color: COLORS.primaryLight,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.xl,
  },
  loadingText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
  },
  resultContainer: {
    borderRadius: 16,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: 'rgba(139,92,246,0.2)',
    overflow: 'hidden',
  },
  affirmationText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.white,
    lineHeight: 28,
    fontStyle: 'italic',
    marginBottom: SPACING.lg,
    textAlign: 'center',
  },
  meditationBlock: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  meditationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: SPACING.sm,
  },
  meditationTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.primaryLight,
  },
  meditationText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  tryAgainButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: SPACING.sm,
  },
  tryAgainText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primaryLight,
    fontWeight: '600',
  },
});

export default AiMoodSection;
