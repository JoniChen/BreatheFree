import { Ionicons } from '@expo/vector-icons';
import { useScrollToTop } from '@react-navigation/native';
import { useRef } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { fonts } from '@/constants/Typography';
import AppHeader from '@/src/components/AppHeader';
import MilestoneList from '@/src/components/MilestoneList';
import { useQuitProfile } from '@/src/context/QuitProfileContext';
import { useElapsedBreakdown } from '@/src/hooks/useElapsedBreakdown';
import { getMilestoneProgress } from '@/src/lib/milestones';

export default function HealthScreen() {
  const { profile } = useQuitProfile();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];
  const scrollRef = useRef<ScrollView>(null);
  useScrollToTop(scrollRef);
  const breakdown = useElapsedBreakdown(profile?.quitDateTime ?? new Date().toISOString());

  if (!profile) {
    return <View style={{ flex: 1, backgroundColor: colors.background }} />;
  }

  const milestones = getMilestoneProgress(profile.quitDateTime);
  const nextMilestone = milestones.find((m) => !m.achieved);
  const lastAchieved = [...milestones].reverse().find((m) => m.achieved);
  const focusMilestone = lastAchieved ?? nextMilestone ?? milestones[0];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader />
      <ScrollView ref={scrollRef} style={{ flex: 1 }} contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <View style={[styles.heroIcon, { backgroundColor: colors.card2 }]}>
            <Ionicons name="heart" size={44} color={colors.primaryContainer} />
          </View>
          <Text style={[styles.title, { color: colors.text, fontFamily: fonts.headingSemiBold }]}>
            Healing Journey
          </Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>
            Every smoke-free breath is a step towards recovery. See your real-time health
            improvements below.
          </Text>
        </View>

        <View style={styles.focusSection}>
          <Text style={[styles.dayLabel, { color: colors.primary, fontFamily: fonts.headingSemiBold }]}>
            Day {breakdown.days} Smoke-Free
          </Text>
          <View
            style={[
              styles.focusCard,
              { backgroundColor: colors.primarySoft, borderColor: colors.primaryContainer + '33' },
            ]}>
            <View style={styles.focusHeaderRow}>
              <Ionicons name="flash" size={20} color={colors.primary} />
              <Text
                style={[styles.focusTitle, { color: colors.text, fontFamily: fonts.headingSemiBold }]}>
                Today's Health Focus
              </Text>
            </View>
            <Text style={[styles.focusDescription, { color: colors.muted }]}>
              {focusMilestone.description}
            </Text>
          </View>
        </View>

        <MilestoneList quitDateTime={profile.quitDateTime} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    paddingTop: 4,
    paddingBottom: 60,
    gap: 16,
  },
  hero: {
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  heroIcon: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 26,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 23,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  focusSection: {
    gap: 16,
  },
  dayLabel: {
    fontSize: 19,
    textAlign: 'center',
  },
  focusCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 20,
    gap: 8,
  },
  focusHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  focusTitle: {
    fontSize: 16,
  },
  focusDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
});
