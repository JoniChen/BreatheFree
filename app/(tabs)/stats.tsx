import { Ionicons } from '@expo/vector-icons';
import { useScrollToTop } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useRef } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { fonts } from '@/constants/Typography';
import AppHeader from '@/src/components/AppHeader';
import StatCard from '@/src/components/StatCard';
import { useQuitProfile } from '@/src/context/QuitProfileContext';
import { formatILS, getCigsAvoided, getMoneySavedILS } from '@/src/lib/calculations';
import {
  formatRelativeTime,
  getCurrentStreak,
  getMostCommonTimeOfDay,
  getMostCommonTrigger,
  getResistedRate,
  getTriggerLabel,
} from '@/src/lib/cravingInsights';
import { getStrongLabel } from '@/src/lib/encouragement';
import { useElapsedBreakdown } from '@/src/hooks/useElapsedBreakdown';
import { getMilestoneProgress } from '@/src/lib/milestones';
import { getQuoteOfTheDay } from '@/src/lib/motivationalQuotes';

export default function StatsScreen() {
  const { profile, cravingLog } = useQuitProfile();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];
  const router = useRouter();
  const breakdown = useElapsedBreakdown(profile?.quitDateTime ?? new Date().toISOString());
  const scrollRef = useRef<ScrollView>(null);
  useScrollToTop(scrollRef);

  const resistedRate = getResistedRate(cravingLog);
  const streak = getCurrentStreak(cravingLog);
  const commonTrigger = getMostCommonTrigger(cravingLog);
  const commonTimeOfDay = getMostCommonTimeOfDay(cravingLog);
  const quote = getQuoteOfTheDay();

  if (!profile) {
    return <View style={{ flex: 1, backgroundColor: colors.background }} />;
  }

  const cigsAvoided = getCigsAvoided(profile);
  const moneySaved = getMoneySavedILS(profile);
  const milestones = getMilestoneProgress(profile.quitDateTime);
  const lastAchieved = [...milestones].reverse().find((m) => m.achieved);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader />
      <ScrollView ref={scrollRef} style={{ flex: 1 }} contentContainerStyle={styles.scroll}>
        <View style={[styles.heroCard, { backgroundColor: colors.card2 }]}>
          <Ionicons name="sparkles" size={32} color={colors.primary} />
          <Text style={[styles.heroTitle, { color: colors.primary, fontFamily: fonts.headingSemiBold }]}>
            You are breathing easier.
          </Text>
          <Text style={[styles.heroSubtitle, { color: colors.muted }]}>
            Every moment you choose fresh air is a victory. The journey to a cleaner, healthier
            life is happening right now.
          </Text>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: fonts.headingSemiBold }]}>
          Your Milestones
        </Text>
        <View style={[styles.milestoneCard, { backgroundColor: colors.card2 }]}>
          <View style={[styles.milestoneIcon, { backgroundColor: colors.primaryContainer }]}>
            <Ionicons name="flame" size={36} color={colors.onPrimaryContainer} />
          </View>
          <View style={styles.milestoneTextCol}>
            <Text style={[styles.milestoneTitle, { color: colors.text, fontFamily: fonts.headingSemiBold }]}>
              {getStrongLabel(breakdown.days)}
            </Text>
            <Text style={[styles.milestoneDescription, { color: colors.muted }]}>
              {lastAchieved
                ? lastAchieved.description
                : 'Your body is already healing, one smoke-free hour at a time.'}
            </Text>
          </View>
        </View>
        <View style={[styles.skippedCard, { backgroundColor: colors.card2 }]}>
          <Text style={[styles.skippedValue, { color: colors.primary, fontFamily: fonts.headingSemiBold }]}>
            {cigsAvoided.toLocaleString()}
          </Text>
          <Text style={[styles.skippedLabel, { color: colors.outline }]}>Cigarettes Skipped</Text>
          <View style={styles.heartRow}>
            <Ionicons name="heart" size={13} color={colors.primaryContainer} />
            <Ionicons name="heart" size={13} color={colors.primaryContainer} />
            <Ionicons name="heart" size={13} color={colors.primaryContainer} />
          </View>
        </View>

        <View style={[styles.quoteCard, { backgroundColor: colors.tertiary }]}>
          <Text style={[styles.quoteMark, { color: colors.onTertiary, opacity: 0.2 }]}>&ldquo;</Text>
          <Text style={[styles.quoteText, { color: colors.onTertiary }]}>&ldquo;{quote}&rdquo;</Text>
        </View>
        <View style={[styles.savingsCard, { backgroundColor: colors.card3 }]}>
          <View style={[styles.savingsIcon, { backgroundColor: colors.secondaryContainer }]}>
            <Ionicons name="wallet" size={24} color={colors.onSecondaryContainer} />
          </View>
          <Text style={[styles.savingsValue, { color: colors.text, fontFamily: fonts.headingSemiBold }]}>
            {formatILS(moneySaved)}
          </Text>
          <Text style={[styles.savingsLabel, { color: colors.muted }]}>Total saved</Text>
          <Pressable
            style={[styles.savingsButton, { borderColor: colors.secondary }]}
            onPress={() => router.push('/(tabs)/health')}>
            <Text style={[styles.savingsButtonText, { color: colors.secondary }]}>View Progress</Text>
          </Pressable>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: fonts.headingSemiBold }]}>
          Craving Log
        </Text>
        {cravingLog.length === 0 ? (
          <View style={[styles.emptyCard, { backgroundColor: colors.card2 }]}>
            <Ionicons name="pulse-outline" size={32} color={colors.muted} />
            <Text style={[styles.emptyText, { color: colors.muted }]}>
              No cravings logged yet. Use Support next time an urge hits — it'll show up here.
            </Text>
          </View>
        ) : (
          <>
            <View style={styles.statsRow}>
              <StatCard
                icon="checkmark-done"
                label="Resisted"
                value={`${resistedRate}%`}
                sublabel={`${cravingLog.length} logged`}
              />
              <StatCard icon="flame" label="Current streak" value={streak.toString()} sublabel="in a row" />
            </View>

            <View style={styles.statsRow}>
              {commonTrigger && (
                <StatCard icon="analytics" label="Top trigger" value={getTriggerLabel(commonTrigger)} />
              )}
              {commonTimeOfDay && (
                <StatCard icon="time" label="Most common time" value={commonTimeOfDay} />
              )}
            </View>

            <View style={styles.list}>
              {cravingLog.slice(0, 30).map((event) => (
                <View key={event.id} style={[styles.logRow, { backgroundColor: colors.card2 }]}>
                  <Ionicons
                    name={event.resisted ? 'checkmark-circle' : 'heart'}
                    size={20}
                    color={event.resisted ? colors.primary : colors.danger}
                  />
                  <View style={styles.logTextCol}>
                    <Text style={[styles.logTrigger, { color: colors.text }]}>
                      {getTriggerLabel(event.trigger)}
                    </Text>
                    <Text style={[styles.logMeta, { color: colors.muted }]}>
                      Intensity {event.intensity}/5 · {formatRelativeTime(event.timestamp)}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: 20,
    paddingTop: 4,
    paddingBottom: 60,
    gap: 14,
  },
  heroCard: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    gap: 10,
    marginBottom: 4,
  },
  heroTitle: {
    fontSize: 22,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 19,
    marginTop: 6,
  },
  milestoneCard: {
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  milestoneIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  milestoneTextCol: {
    flex: 1,
    gap: 4,
  },
  milestoneTitle: {
    fontSize: 17,
  },
  milestoneDescription: {
    fontSize: 13.5,
    lineHeight: 19,
  },
  skippedCard: {
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    gap: 2,
  },
  skippedValue: {
    fontSize: 26,
  },
  skippedLabel: {
    fontSize: 12.5,
  },
  heartRow: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 10,
  },
  quoteCard: {
    borderRadius: 12,
    padding: 24,
  },
  quoteMark: {
    position: 'absolute',
    top: 6,
    left: 18,
    fontSize: 64,
    fontFamily: fonts.display,
  },
  quoteText: {
    fontSize: 16,
    fontFamily: fonts.bodyMedium,
    fontStyle: 'italic',
    lineHeight: 23,
  },
  savingsCard: {
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    gap: 2,
  },
  savingsIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  savingsValue: {
    fontSize: 20,
  },
  savingsLabel: {
    fontSize: 13.5,
  },
  savingsButton: {
    marginTop: 12,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  savingsButtonText: {
    fontSize: 13,
    fontFamily: fonts.bodySemiBold,
  },
  emptyCard: {
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    gap: 12,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  list: {
    gap: 10,
  },
  logRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
  },
  logTextCol: {
    gap: 2,
  },
  logTrigger: {
    fontSize: 15,
    fontFamily: fonts.bodyBold,
  },
  logMeta: {
    fontSize: 12,
  },
});
