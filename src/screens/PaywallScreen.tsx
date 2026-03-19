import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSubscription } from '../context/SubscriptionContext';
import { useLanguage } from '../context/LanguageContext';
import { COLORS, SPACING, FONT_SIZES } from '../constants/theme';
import { TranslationKey } from '../constants/i18n';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

interface Benefit {
  icon: 'infinity' | 'brain' | 'moon-waning-crescent' | 'chart-line';
  titleKey: TranslationKey;
  subtitleKey: TranslationKey;
}

const BENEFITS: Benefit[] = [
  { icon: 'infinity', titleKey: 'benefitUnlimited', subtitleKey: 'benefitUnlimitedDesc' },
  { icon: 'brain', titleKey: 'benefitAI', subtitleKey: 'benefitAIDesc' },
  { icon: 'moon-waning-crescent', titleKey: 'benefitSleep', subtitleKey: 'benefitSleepDesc' },
  { icon: 'chart-line', titleKey: 'benefitProgress', subtitleKey: 'benefitProgressDesc' },
];

type Props = NativeStackScreenProps<RootStackParamList, 'Paywall'>;

const PaywallScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { subscribe } = useSubscription();
  const { t } = useLanguage();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');

  const handleSubscribe = () => {
    subscribe(selectedPlan);
    navigation.replace('Main');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient
        colors={['#0f0520', '#1a0a3e', '#2d1065', '#4c1d95']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + SPACING.md, paddingBottom: insets.bottom + SPACING.lg },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Close button */}
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => navigation.replace('Main')}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons name="close" size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconCircle}>
            <MaterialCommunityIcons name="flower-tulip" size={40} color={COLORS.gold} />
          </View>
          <Text style={styles.title}>{t('paywallTitle')}</Text>
          <Text style={styles.subtitle}>{t('paywallSubtitle')}</Text>
        </View>

        {/* Benefits */}
        <View style={styles.benefitsContainer}>
          {BENEFITS.map((benefit, index) => (
            <View key={index} style={styles.benefitRow}>
              <LinearGradient
                colors={['#7c3aed', '#6366f1']}
                style={styles.benefitIconContainer}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <MaterialCommunityIcons name={benefit.icon} size={20} color={COLORS.white} />
              </LinearGradient>
              <View style={styles.benefitText}>
                <Text style={styles.benefitTitle}>{t(benefit.titleKey)}</Text>
                <Text style={styles.benefitSubtitle}>{t(benefit.subtitleKey)}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Plans */}
        <View style={styles.plansContainer}>
          {/* Yearly Plan */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setSelectedPlan('yearly')}
            style={[styles.planCard, selectedPlan === 'yearly' && styles.planCardSelected]}
          >
            <LinearGradient
              colors={
                selectedPlan === 'yearly'
                  ? ['rgba(124,58,237,0.3)', 'rgba(99,102,241,0.3)']
                  : ['rgba(35,24,69,0.6)', 'rgba(45,32,87,0.6)']
              }
              style={StyleSheet.absoluteFill}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
            <View style={styles.saveBadge}>
              <Text style={styles.saveBadgeText}>{t('saveBadge')}</Text>
            </View>
            <View style={styles.planInfo}>
              <View style={styles.radioOuter}>
                {selectedPlan === 'yearly' && <View style={styles.radioInner} />}
              </View>
              <View style={styles.planDetails}>
                <Text style={styles.planName}>{t('planYearly')}</Text>
                <Text style={styles.planPrice}>
                  {t('planYearlyPrice')}
                  <Text style={styles.planPeriod}>{t('planYearlyPeriod')}</Text>
                </Text>
                <Text style={styles.planMonthly}>{t('planYearlyMonthly')}</Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* Monthly Plan */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setSelectedPlan('monthly')}
            style={[styles.planCard, selectedPlan === 'monthly' && styles.planCardSelected]}
          >
            <LinearGradient
              colors={
                selectedPlan === 'monthly'
                  ? ['rgba(124,58,237,0.3)', 'rgba(99,102,241,0.3)']
                  : ['rgba(35,24,69,0.6)', 'rgba(45,32,87,0.6)']
              }
              style={StyleSheet.absoluteFill}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
            <View style={styles.planInfo}>
              <View style={styles.radioOuter}>
                {selectedPlan === 'monthly' && <View style={styles.radioInner} />}
              </View>
              <View style={styles.planDetails}>
                <Text style={styles.planName}>{t('planMonthly')}</Text>
                <Text style={styles.planPrice}>
                  {t('planMonthlyPrice')}
                  <Text style={styles.planPeriod}>{t('planMonthlyPeriod')}</Text>
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* CTA Button */}
        <TouchableOpacity activeOpacity={0.85} onPress={handleSubscribe}>
          <LinearGradient
            colors={['#7c3aed', '#6366f1', '#818cf8']}
            style={styles.ctaButton}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.ctaText}>{t('ctaButton')}</Text>
            <Text style={styles.ctaSubtext}>{t('ctaSubtext')}</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>{t('footerCancel')}</Text>
          <View style={styles.footerLinks}>
            <TouchableOpacity>
              <Text style={styles.footerLink}>{t('footerTerms')}</Text>
            </TouchableOpacity>
            <Text style={styles.footerDot}>•</Text>
            <TouchableOpacity>
              <Text style={styles.footerLink}>{t('footerPrivacy')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
  },
  closeButton: {
    alignSelf: 'flex-end',
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(124, 58, 237, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
    borderWidth: 2,
    borderColor: 'rgba(139, 92, 246, 0.4)',
  },
  title: {
    fontSize: FONT_SIZES.title,
    fontWeight: '800',
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: SPACING.sm,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 26,
  },
  benefitsContainer: {
    marginBottom: SPACING.xl,
    gap: SPACING.md,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(35, 24, 69, 0.5)',
    borderRadius: 16,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.15)',
  },
  benefitIconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  benefitText: {
    flex: 1,
  },
  benefitTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: 2,
  },
  benefitSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    lineHeight: 20,
  },
  plansContainer: {
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  planCard: {
    borderRadius: 16,
    padding: SPACING.lg,
    borderWidth: 2,
    borderColor: 'rgba(139, 92, 246, 0.2)',
    overflow: 'hidden',
    position: 'relative',
  },
  planCardSelected: {
    borderColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  saveBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: COLORS.gold,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderBottomLeftRadius: 12,
    borderTopRightRadius: 14,
  },
  saveBadgeText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '800',
    color: '#1a0533',
    letterSpacing: 0.5,
  },
  planInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  radioInner: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.primary,
  },
  planDetails: {
    flex: 1,
  },
  planName: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.white,
    marginBottom: 4,
  },
  planPrice: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
    color: COLORS.white,
  },
  planPeriod: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '400',
    color: COLORS.textMuted,
  },
  planMonthly: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gold,
    marginTop: 2,
    fontWeight: '600',
  },
  ctaButton: {
    borderRadius: 16,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.lg,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  ctaText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: 0.5,
  },
  ctaSubtext: {
    fontSize: FONT_SIZES.xs,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
  footer: {
    alignItems: 'center',
    gap: SPACING.sm,
  },
  footerText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  footerLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  footerLink: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    textDecorationLine: 'underline',
  },
  footerDot: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.xs,
  },
});

export default PaywallScreen;
