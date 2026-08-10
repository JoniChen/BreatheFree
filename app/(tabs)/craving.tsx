import { Ionicons } from '@expo/vector-icons';
import { useScrollToTop } from '@react-navigation/native';
import { useRef, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text, View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { fonts } from '@/constants/Typography';
import AppHeader from '@/src/components/AppHeader';
import BreathingExercise from '@/src/components/BreathingExercise';
import CravingInterventionModal from '@/src/components/CravingInterventionModal';
import { useQuitProfile } from '@/src/context/QuitProfileContext';
import { COPING_SCRIPTS, getCopingScript } from '@/src/lib/copingScripts';
import { CravingTrigger } from '@/src/types';

type Step = 'picker' | 'script' | 'confirmation';

function generateId() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

const DISTRACTION_IDEAS = [
  'Splash cold water on your face, or hold an ice cube for 30 seconds.',
  'Send a text to someone you care about right now.',
  'Do 10 jumping jacks or a lap around the room.',
  'Look up and name 5 things you can see, 4 you can hear, 3 you can touch.',
  'Tidy one small thing within arm\'s reach.',
];

const WHY_I_QUIT_REMINDER =
  "Your future self is counting on this moment. Every craving you get through is proof you're already becoming the person you quit for.";

export default function CravingScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];
  const insets = useSafeAreaInsets();
  const { logCraving } = useQuitProfile();
  const scrollRef = useRef<ScrollView>(null);
  useScrollToTop(scrollRef);

  const [step, setStep] = useState<Step>('picker');
  const [trigger, setTrigger] = useState<CravingTrigger | null>(null);
  const [intensity, setIntensity] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [lastResisted, setLastResisted] = useState(true);
  const [showQuickBreathing, setShowQuickBreathing] = useState(false);
  const [showIntervention, setShowIntervention] = useState(false);

  const reset = () => {
    setStep('picker');
    setTrigger(null);
    setIntensity(3);
    setShowQuickBreathing(false);
  };

  const handleDistractMe = () => {
    const tip = DISTRACTION_IDEAS[Math.floor(Math.random() * DISTRACTION_IDEAS.length)];
    Alert.alert('Try this', tip);
  };

  const handleWhyDidIQuit = () => {
    Alert.alert('Remember why', WHY_I_QUIT_REMINDER);
  };

  const handleSelectTrigger = (t: CravingTrigger) => {
    setTrigger(t);
    setIntensity(3);
    setStep('script');
  };

  const handleInterventionSelectTrigger = (t: CravingTrigger) => {
    setShowIntervention(false);
    handleSelectTrigger(t);
  };

  const handleEmergencyChat = () => {
    setShowIntervention(false);
    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 300);
  };

  const handleOutcome = async (resisted: boolean) => {
    if (!trigger) return;
    await logCraving({
      id: generateId(),
      timestamp: new Date().toISOString(),
      trigger,
      intensity,
      resisted,
    });
    setLastResisted(resisted);
    setStep('confirmation');
  };

  if (step === 'picker') {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <AppHeader />
        <ScrollView ref={scrollRef} style={{ flex: 1 }} contentContainerStyle={styles.scroll}>
          <Pressable
            testID="sos-banner"
            style={[styles.sosBanner, { backgroundColor: colors.danger }]}
            onPress={() => setShowIntervention(true)}>
            <Ionicons name="flame" size={20} color={colors.onDanger} />
            <Text style={[styles.sosBannerText, { color: colors.onDanger }]}>I'm Having a Craving</Text>
          </Pressable>

          <Text style={[styles.title, { color: colors.text, fontFamily: fonts.headingSemiBold }]}>
            Select Your Trigger
          </Text>
          <View style={styles.grid}>
            {COPING_SCRIPTS.map((s) => (
              <Pressable
                key={s.trigger}
                testID={`trigger-${s.trigger}`}
                style={[styles.gridItem, { backgroundColor: colors.card2, borderColor: colors.border }]}
                onPress={() => handleSelectTrigger(s.trigger)}>
                <Ionicons name={s.icon} size={26} color={colors.secondary} />
                <Text style={[styles.gridLabel, { color: colors.text }]}>{s.label}</Text>
              </Pressable>
            ))}
          </View>

          <View style={[styles.chatCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.chatHeaderRow}>
              <Ionicons name="chatbubble-ellipses" size={20} color={colors.primary} />
              <Text style={[styles.chatTitle, { color: colors.text, fontFamily: fonts.headingSemiBold }]}>
                Craving Assistant
              </Text>
            </View>
            <View style={styles.chatBubbleRow}>
              <View style={[styles.chatAvatar, { backgroundColor: colors.primaryContainer }]}>
                <Ionicons name="chatbubble-ellipses" size={14} color={colors.onPrimaryContainer} />
              </View>
              <View style={[styles.chatBubble, { backgroundColor: colors.card2 }]}>
                <Text style={[styles.chatBubbleText, { color: colors.text }]}>
                  I see you're dealing with a craving. Remember, this feeling usually passes in
                  3-5 minutes. Take a deep breath.
                </Text>
              </View>
            </View>
            <View style={styles.chatChipsRow}>
              <Pressable
                style={[styles.chatChip, { borderColor: colors.primary }]}
                onPress={handleDistractMe}>
                <Text style={[styles.chatChipText, { color: colors.primary }]}>Distract me</Text>
              </Pressable>
              <Pressable
                style={[styles.chatChip, { borderColor: colors.primary }]}
                onPress={() => setShowQuickBreathing((v) => !v)}>
                <Text style={[styles.chatChipText, { color: colors.primary }]}>Breathing exercise</Text>
              </Pressable>
              <Pressable
                style={[styles.chatChip, { borderColor: colors.primary }]}
                onPress={handleWhyDidIQuit}>
                <Text style={[styles.chatChipText, { color: colors.primary }]}>Why did I quit?</Text>
              </Pressable>
            </View>
            {showQuickBreathing && (
              <View style={styles.chatBreathingWrap}>
                <BreathingExercise />
              </View>
            )}
          </View>
        </ScrollView>
        <CravingInterventionModal
          visible={showIntervention}
          onClose={() => setShowIntervention(false)}
          onEmergencyChat={handleEmergencyChat}
          onSelectTrigger={handleInterventionSelectTrigger}
        />
      </View>
    );
  }

  if (step === 'script' && trigger) {
    const script = getCopingScript(trigger);
    return (
      <ScrollView
        ref={scrollRef}
        style={{ flex: 1, backgroundColor: colors.background }}
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 4 }]}>
        <Pressable onPress={reset} style={styles.backRow}>
          <Ionicons name="chevron-back" size={18} color={colors.primary} />
          <Text style={[styles.backLabel, { color: colors.primary }]}>Choose a different situation</Text>
        </Pressable>

        <Text style={[styles.title, { color: colors.text, fontFamily: fonts.display }]}>
          {script.label}
        </Text>
        <Text style={[styles.why, { color: colors.muted }]}>{script.why}</Text>

        <View style={styles.actionsList}>
          {script.actions.map((action, i) => (
            <View key={i} style={[styles.actionRow, { backgroundColor: colors.card2 }]}>
              <View style={[styles.actionBadge, { backgroundColor: colors.primary }]}>
                <Text style={[styles.actionBadgeText, { color: colors.onPrimary, fontFamily: fonts.bodyBold }]}>
                  {i + 1}
                </Text>
              </View>
              <Text style={[styles.actionText, { color: colors.text }]}>{action}</Text>
            </View>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { color: colors.secondary, fontFamily: fonts.bodyBold }]}>
          OR JUST BREATHE THROUGH IT
        </Text>
        <BreathingExercise />

        <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: fonts.bodyBold }]}>
          How intense is the craving?
        </Text>
        <View style={styles.intensityRow}>
          {([1, 2, 3, 4, 5] as const).map((n) => (
            <Pressable
              key={n}
              testID={`intensity-${n}`}
              style={[
                styles.intensityDot,
                {
                  borderColor: colors.primary,
                  backgroundColor: intensity === n ? colors.primary : 'transparent',
                },
              ]}
              onPress={() => setIntensity(n)}>
              <Text
                style={[
                  styles.intensityLabel,
                  { color: intensity === n ? colors.onPrimary : colors.primary, fontFamily: fonts.headingBold },
                ]}>
                {n}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.outcomeRow}>
          <Pressable
            testID="resisted-button"
            style={[styles.outcomeButton, { backgroundColor: colors.primary }]}
            onPress={() => handleOutcome(true)}>
            <Text style={[styles.outcomeButtonText, { color: colors.onPrimary, fontFamily: fonts.bodyBold }]}>
              I resisted 💪
            </Text>
          </Pressable>
          <Pressable
            testID="smoked-button"
            style={[styles.outcomeButton, styles.outcomeOutline, { borderColor: colors.danger }]}
            onPress={() => handleOutcome(false)}>
            <Text style={{ color: colors.danger, fontFamily: fonts.bodyBold }}>I smoked</Text>
          </Pressable>
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={[styles.confirmationContainer, { backgroundColor: colors.background }]}>
      <Ionicons
        name={lastResisted ? 'checkmark-circle' : 'heart'}
        size={64}
        color={lastResisted ? colors.primary : colors.danger}
      />
      <Text style={[styles.title, { color: colors.text, fontFamily: fonts.display, textAlign: 'center' }]}>
        {lastResisted ? 'You got through it' : "That's okay — keep going"}
      </Text>
      <Text style={[styles.subtitle, { color: colors.muted, textAlign: 'center' }]}>
        {lastResisted
          ? 'Logged. That craving is over, and every one you get through makes the next one easier.'
          : "One cigarette doesn't erase your progress. Your quit isn't over — pick back up right now."}
      </Text>
      <Pressable style={[styles.confirmationButton, { backgroundColor: colors.primary }]} onPress={reset}>
        <Text style={[styles.outcomeButtonText, { color: colors.onPrimary, fontFamily: fonts.bodyBold }]}>
          Done
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: 20,
    paddingTop: 4,
    paddingBottom: 60,
    gap: 16,
  },
  sosBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 999,
    paddingVertical: 14,
  },
  sosBannerText: {
    fontSize: 15,
    fontFamily: fonts.bodyBold,
  },
  title: {
    fontSize: 24,
    marginTop: 4,
  },
  subtitle: {
    fontSize: 14.5,
    lineHeight: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 4,
  },
  gridItem: {
    width: '47%',
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 22,
    alignItems: 'center',
    gap: 8,
  },
  chatCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    gap: 14,
    marginTop: 4,
  },
  chatHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  chatTitle: {
    fontSize: 17,
  },
  chatBubbleRow: {
    flexDirection: 'row',
    gap: 10,
    maxWidth: '90%',
  },
  chatAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatBubble: {
    flex: 1,
    borderRadius: 16,
    borderTopLeftRadius: 4,
    padding: 12,
  },
  chatBubbleText: {
    fontSize: 14,
    lineHeight: 20,
  },
  chatChipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingLeft: 38,
  },
  chatChip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  chatChipText: {
    fontSize: 12.5,
    fontFamily: fonts.bodySemiBold,
  },
  chatBreathingWrap: {
    paddingTop: 4,
  },
  gridLabel: {
    fontSize: 14,
    fontFamily: fonts.bodyBold,
    textAlign: 'center',
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 16,
  },
  backLabel: {
    fontFamily: fonts.bodySemiBold,
  },
  why: {
    fontSize: 14.5,
    lineHeight: 20,
  },
  actionsList: {
    gap: 10,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
    padding: 12,
    borderRadius: 16,
    alignItems: 'center',
  },
  actionBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBadgeText: {
    fontSize: 12,
  },
  actionText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 13,
    letterSpacing: 0.6,
    marginTop: 8,
  },
  intensityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  intensityDot: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  intensityLabel: {
    fontSize: 15,
  },
  outcomeRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  outcomeButton: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  outcomeOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
  },
  outcomeButtonText: {
    fontSize: 15,
  },
  confirmationContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    gap: 12,
  },
  confirmationButton: {
    marginTop: 12,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignSelf: 'center',
  },
});
