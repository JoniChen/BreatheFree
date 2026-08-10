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
import CircularProgress from '@/src/components/CircularProgress';
import { useQuitProfile } from '@/src/context/QuitProfileContext';
import { getCigsAvoided, getMoneySavedILS } from '@/src/lib/calculations';
import { getEncouragementLine, getGreeting } from '@/src/lib/encouragement';
import { getMilestoneProgress } from '@/src/lib/milestones';
import { getQuoteOfTheDay } from '@/src/lib/motivationalQuotes';
import { useElapsedBreakdown } from '@/src/hooks/useElapsedBreakdown';

export default function HomeScreen() {
  const { profile } = useQuitProfile();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];
  const router = useRouter();
  const breakdown = useElapsedBreakdown(profile?.quitDateTime ?? new Date().toISOString());
  const scrollRef = useRef<ScrollView>(null);
  useScrollToTop(scrollRef);

  if (!profile) {
    return <View style={[styles.screen, { backgroundColor: colors.background }]} />;
  }

  const cigsAvoided = getCigsAvoided(profile);
  const moneySaved = getMoneySavedILS(profile);
  const quote = getQuoteOfTheDay();
  const milestones = getMilestoneProgress(profile.quitDateTime);
  const nextMilestone = milestones.find((m) => !m.achieved);
  const outerRingProgress = nextMilestone ? nextMilestone.progress : 1;
  const todayProgress = (breakdown.hours * 60 + breakdown.minutes) / 1440;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader />
      <ScrollView ref={scrollRef} style={styles.screen} contentContainerStyle={styles.content}>
        <Text style={[styles.greeting, { color: colors.text, fontFamily: fonts.headingSemiBold }]}>
          {getGreeting(profile.name)}
        </Text>
        <Text style={[styles.encouragement, { color: colors.muted }]}>
          {getEncouragementLine(breakdown.days)}
        </Text>

        <View style={[styles.ringCard, { backgroundColor: colors.card2, borderColor: colors.card3 }]}>
          <View style={styles.ringStack}>
            <CircularProgress
              size={168}
              strokeWidth={8}
              progress={outerRingProgress}
              color={colors.primary}
              trackColor={colors.border}
            />
            <View style={styles.ringInner}>
              <CircularProgress
                size={126}
                strokeWidth={6}
                progress={todayProgress}
                color={colors.secondary}
                trackColor={colors.border}
              />
            </View>
            <View style={styles.ringCenter}>
              <Text style={[styles.ringValue, { color: colors.text, fontFamily: fonts.display }]}>
                {breakdown.days}
              </Text>
              <Text style={[styles.ringLabel, { color: colors.muted }]}>DAYS</Text>
            </View>
          </View>
          <View style={styles.subRow}>
            <View style={styles.subStat}>
              <Text style={[styles.subValue, { color: colors.text, fontFamily: fonts.headingSemiBold }]}>
                {breakdown.hours}
              </Text>
              <Text style={[styles.subLabel, { color: colors.muted }]}>Hours</Text>
            </View>
            <View style={[styles.subDivider, { backgroundColor: colors.border }]} />
            <View style={styles.subStat}>
              <Text style={[styles.subValue, { color: colors.text, fontFamily: fonts.headingSemiBold }]}>
                {breakdown.minutes}
              </Text>
              <Text style={[styles.subLabel, { color: colors.muted }]}>Mins</Text>
            </View>
          </View>
        </View>

        <View style={[styles.statCard, { backgroundColor: colors.card3 }]}>
          <View style={styles.statTextCol}>
            <View style={styles.statLabelRow}>
              <Ionicons name="ban-outline" size={16} color={colors.primary} />
              <Text style={[styles.statLabel, { color: colors.muted }]}>Cigarettes Avoided</Text>
            </View>
            <Text style={[styles.statValue, { color: colors.text, fontFamily: fonts.display }]}>
              {cigsAvoided.toLocaleString()}
            </Text>
          </View>
          <View style={[styles.statIconBadge, { backgroundColor: colors.primarySoft }]}>
            <Ionicons name="cloud-outline" size={22} color={colors.primary} />
          </View>
        </View>

        <View style={[styles.statCard, { backgroundColor: colors.primaryContainer }]}>
          <View style={styles.statTextCol}>
            <View style={styles.statLabelRow}>
              <Ionicons name="wallet-outline" size={16} color={colors.onPrimaryContainer} />
              <Text style={[styles.statLabel, { color: colors.onPrimaryContainer, opacity: 0.85 }]}>
                Money Saved
              </Text>
            </View>
            <View style={styles.moneyRow}>
              <Text
                style={[
                  styles.moneySymbol,
                  { color: colors.onPrimaryContainer, fontFamily: fonts.headingSemiBold },
                ]}>
                ₪
              </Text>
              <Text
                style={[styles.statValue, { color: colors.onPrimaryContainer, fontFamily: fonts.display }]}>
                {Math.round(moneySaved).toLocaleString('he-IL')}
              </Text>
            </View>
          </View>
          <Pressable
            style={[styles.arrowButton, { backgroundColor: colors.onPrimaryContainer }]}
            onPress={() => router.push('/(tabs)/health')}>
            <Ionicons name="arrow-forward" size={18} color={colors.primaryContainer} />
          </Pressable>
        </View>

        <View
          style={[
            styles.quoteCard,
            { backgroundColor: colors.tertiaryContainer + '1A', borderColor: colors.tertiaryContainer + '33' },
          ]}>
          <Text style={[styles.quoteMark, { color: colors.tertiary, opacity: 0.18 }]}>&ldquo;</Text>
          <Text style={[styles.quoteText, { color: colors.text }]}>&ldquo;{quote}&rdquo;</Text>
          <View style={styles.quoteLabelRow}>
            <View style={[styles.quoteDivider, { backgroundColor: colors.border }]} />
            <Text style={[styles.quoteLabel, { color: colors.muted }]}>Daily Tip</Text>
            <View style={[styles.quoteDivider, { backgroundColor: colors.border }]} />
          </View>
        </View>

        <Pressable
          style={[styles.cravingButton, { backgroundColor: colors.card3, borderColor: colors.border }]}
          onPress={() => router.push('/(tabs)/craving')}>
          <Ionicons name="heart" size={18} color={colors.danger} />
          <Text style={[styles.cravingButtonText, { color: colors.text, fontFamily: fonts.headingSemiBold }]}>
            Log a Craving
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 8,
    paddingBottom: 60,
    gap: 16,
  },
  greeting: {
    fontSize: 22,
  },
  encouragement: {
    fontSize: 16,
    marginTop: -8,
  },
  ringCard: {
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 24,
    alignItems: 'center',
    gap: 16,
    marginTop: 4,
  },
  ringStack: {
    width: 168,
    height: 168,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringInner: {
    position: 'absolute',
  },
  ringCenter: {
    position: 'absolute',
    alignItems: 'center',
  },
  ringValue: {
    fontSize: 40,
  },
  ringLabel: {
    fontSize: 12,
    fontFamily: fonts.bodyMedium,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginTop: -2,
  },
  subRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  subStat: {
    alignItems: 'center',
    minWidth: 48,
  },
  subDivider: {
    width: 1,
    alignSelf: 'stretch',
  },
  subValue: {
    fontSize: 22,
  },
  subLabel: {
    fontSize: 12,
    marginTop: 1,
  },
  statCard: {
    borderRadius: 12,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statTextCol: {
    gap: 4,
  },
  statLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statLabel: {
    fontSize: 14,
    fontFamily: fonts.bodyMedium,
  },
  statValue: {
    fontSize: 34,
  },
  moneyRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  moneySymbol: {
    fontSize: 20,
    opacity: 0.8,
  },
  statIconBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quoteCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 24,
    alignItems: 'center',
    gap: 12,
  },
  quoteMark: {
    position: 'absolute',
    top: 4,
    left: 16,
    fontSize: 56,
    fontFamily: fonts.display,
  },
  quoteText: {
    fontSize: 17,
    fontFamily: fonts.bodyMedium,
    lineHeight: 25,
    fontStyle: 'italic',
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  quoteLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  quoteDivider: {
    width: 24,
    height: 1,
  },
  quoteLabel: {
    fontSize: 13,
    fontFamily: fonts.bodyMedium,
  },
  cravingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderRadius: 999,
    borderWidth: 1,
    paddingVertical: 16,
    marginTop: 4,
  },
  cravingButtonText: {
    fontSize: 17,
  },
});
