import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useLanguage } from '../context/LanguageContext';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';

const MeditationsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient
        colors={['#0f0520', '#1a0a3e', '#2d1065']}
        style={{ ...StyleSheet.absoluteFillObject }}
      />
      <View style={[styles.content, { paddingTop: insets.top + SPACING.lg }]}>
        <Text style={styles.title}>{t('meditationsTitle')}</Text>
        <Text style={styles.subtitle}>{t('meditationsWip')}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  title: {
    fontSize: FONT_SIZES.title,
    fontWeight: '800',
    color: COLORS.white,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textMuted,
  },
});

export default MeditationsScreen;
