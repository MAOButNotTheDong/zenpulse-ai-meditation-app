import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
  Animated,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLanguage } from '../context/LanguageContext';
import { useSubscription } from '../context/SubscriptionContext';
import { MEDITATIONS, getNextInFilter } from '../constants/meditations';
import { COLORS, SPACING, FONT_SIZES } from '../constants/theme';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

const { width } = Dimensions.get('window');
const noop = () => {};

type Props = NativeStackScreenProps<RootStackParamList, 'Player'>;

const PlayerScreen: React.FC<Props> = ({ navigation, route }) => {
  const [currentId, setCurrentId] = useState(route.params.meditationId);
  const meditation = MEDITATIONS.find((m) => m.id === currentId) ?? MEDITATIONS[0];

  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const { isSubscribed } = useSubscription();

  const [isPlaying, setIsPlaying] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const autoPlayRef = useRef(false);

  const durationText = t(meditation.durationKey);
  const totalMinutes = parseInt(durationText, 10) || 10;
  const totalSeconds = totalMinutes * 60;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const startPulse = useCallback(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.15,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [pulseAnim]);

  const stopPulse = useCallback(() => {
    pulseAnim.stopAnimation();
    pulseAnim.setValue(1);
  }, [pulseAnim]);

  const totalSecondsRef = useRef(totalSeconds);
  totalSecondsRef.current = totalSeconds;

  const startPlayback = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setSeconds((prev) => {
        if (prev >= totalSecondsRef.current - 1) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          intervalRef.current = null;
          setIsPlaying(false);
          return totalSecondsRef.current;
        }
        return prev + 1;
      });
    }, 1000);
    setIsPlaying(true);
    startPulse();
  }, [startPulse]);

  const stopPlayback = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
    setIsPlaying(false);
    setSeconds(0);
    stopPulse();
  }, [stopPulse]);

  const handlePlayPause = useCallback(() => {
    if (isPlaying) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
      stopPulse();
      setIsPlaying(false);
    } else {
      startPlayback();
    }
  }, [isPlaying, stopPulse, startPlayback]);

  const hasNext = useMemo(
    () => getNextInFilter(currentId, route.params.filter, isSubscribed) !== null,
    [currentId, route.params.filter, isSubscribed],
  );

  const handleNext = useCallback(() => {
    const next = getNextInFilter(currentId, route.params.filter, isSubscribed);
    if (!next) return;
    autoPlayRef.current = isPlaying;
    stopPlayback();
    setCurrentId(next.id);
  }, [currentId, route.params.filter, isSubscribed, isPlaying, stopPlayback]);

  useEffect(() => {
    if (autoPlayRef.current) {
      autoPlayRef.current = false;
      startPlayback();
    }
  }, [currentId, startPlayback]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const progress = totalSeconds > 0 ? seconds / totalSeconds : 0;

  return (
    <ImageBackground
      source={{ uri: meditation.backgroundImage }}
      style={styles.container}
      onError={noop}
    >
      <StatusBar style="light" />
      <LinearGradient
        colors={['rgba(15,5,32,0.6)', 'rgba(15,5,32,0.75)', 'rgba(15,5,32,0.92)']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />

      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            paddingTop: insets.top,
            paddingBottom: insets.bottom + SPACING.md,
          },
        ]}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => {
              stopPlayback();
              navigation.goBack();
            }}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="chevron-left" size={28} color={COLORS.white} />
          </TouchableOpacity>
          <View style={styles.headerInfo}>
            <Text style={styles.categoryLabel}>{t(meditation.categoryKey)}</Text>
            <Text style={styles.durationLabel}>{durationText}</Text>
          </View>
          <View style={{ width: 44 }} />
        </View>

        {/* Center */}
        <View style={styles.center}>
          <Animated.View style={[styles.emojiCircle, { transform: [{ scale: pulseAnim }] }]}>
            <View style={styles.emojiContainer}>
              <LinearGradient
                colors={['rgba(124,58,237,0.3)', 'rgba(99,102,241,0.2)']}
                style={StyleSheet.absoluteFill}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              />
              <Text style={styles.emojiLarge}>{meditation.image}</Text>
            </View>
          </Animated.View>

          <Text style={styles.titleText}>{t(meditation.titleKey)}</Text>

          <Text style={styles.timer}>{formatTime(seconds)}</Text>

          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          </View>
          <View style={styles.progressLabels}>
            <Text style={styles.progressTime}>{formatTime(seconds)}</Text>
            <Text style={styles.progressTime}>{formatTime(totalSeconds)}</Text>
          </View>
        </View>

        {/* Controls */}
        <View style={styles.controls}>
          <TouchableOpacity
            style={styles.controlSecondary}
            onPress={stopPlayback}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="restart" size={28} color={COLORS.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.85} onPress={handlePlayPause}>
            <LinearGradient
              colors={['#7c3aed', '#6366f1']}
              style={styles.playButton}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <MaterialCommunityIcons
                name={isPlaying ? 'pause' : 'play'}
                size={36}
                color={COLORS.white}
              />
            </LinearGradient>
          </TouchableOpacity>

          {hasNext ? (
            <TouchableOpacity
              style={styles.controlSecondary}
              onPress={handleNext}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons name="skip-forward" size={28} color={COLORS.textSecondary} />
            </TouchableOpacity>
          ) : (
            <View style={styles.controlPlaceholder} />
          )}
        </View>
      </Animated.View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: SPACING.md,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerInfo: {
    alignItems: 'center',
  },
  categoryLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primaryLight,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  durationLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  center: {
    alignItems: 'center',
  },
  emojiCircle: {
    marginBottom: SPACING.xl,
  },
  emojiContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(139,92,246,0.3)',
    overflow: 'hidden',
  },
  emojiLarge: {
    fontSize: 64,
  },
  titleText: {
    fontSize: FONT_SIZES.title,
    fontWeight: '800',
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  timer: {
    fontSize: 48,
    fontWeight: '300',
    color: COLORS.white,
    letterSpacing: 4,
    marginBottom: SPACING.lg,
    fontVariant: ['tabular-nums'],
  },
  progressBar: {
    width: width - SPACING.lg * 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.1)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
    backgroundColor: COLORS.primaryLight,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width - SPACING.lg * 4,
    marginTop: SPACING.xs,
  },
  progressTime: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    fontVariant: ['tabular-nums'],
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xl,
    paddingBottom: SPACING.lg,
  },
  controlSecondary: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  controlPlaceholder: {
    width: 52,
    height: 52,
  },
});

export default PlayerScreen;
