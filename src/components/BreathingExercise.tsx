import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { fonts } from '@/constants/Typography';

type Phase = 'idle' | 'inhale' | 'hold' | 'exhale';

const PHASE_DURATIONS: Record<Exclude<Phase, 'idle'>, number> = {
  inhale: 4000,
  hold: 7000,
  exhale: 8000,
};

const PHASE_LABELS: Record<Exclude<Phase, 'idle'>, string> = {
  inhale: 'Breathe in',
  hold: 'Hold',
  exhale: 'Breathe out',
};

const TOTAL_CYCLES = 4;

export default function BreathingExercise() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];
  const [phase, setPhase] = useState<Phase>('idle');
  const [cycle, setCycle] = useState(0);
  const scale = useRef(new Animated.Value(0.6)).current;
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const animateTo = (toValue: number, duration: number) => {
    Animated.timing(scale, {
      toValue,
      duration,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start();
  };

  const runPhase = (nextPhase: Exclude<Phase, 'idle'>, nextCycle: number) => {
    setPhase(nextPhase);
    setCycle(nextCycle);
    const duration = PHASE_DURATIONS[nextPhase];
    animateTo(nextPhase === 'inhale' ? 1 : nextPhase === 'exhale' ? 0.6 : 1, duration);

    timeoutRef.current = setTimeout(() => {
      if (nextPhase === 'inhale') {
        runPhase('hold', nextCycle);
      } else if (nextPhase === 'hold') {
        runPhase('exhale', nextCycle);
      } else if (nextCycle >= TOTAL_CYCLES) {
        setPhase('idle');
        setCycle(0);
        scale.setValue(0.6);
      } else {
        runPhase('inhale', nextCycle + 1);
      }
    }, duration);
  };

  const start = () => {
    scale.setValue(0.6);
    runPhase('inhale', 1);
  };

  const stop = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    scale.stopAnimation();
    scale.setValue(0.6);
    setPhase('idle');
    setCycle(0);
  };

  return (
    <View style={styles.container}>
      <View style={styles.circleWrap}>
        <Animated.View
          style={[
            styles.circleOuter,
            { borderColor: colors.secondary + '40', transform: [{ scale }] },
          ]}
        />
        <Animated.View
          style={[
            styles.circle,
            {
              backgroundColor: colors.secondarySoft,
              borderColor: colors.secondary,
              transform: [{ scale }],
            },
          ]}
        />
        <Text style={[styles.phaseLabel, { color: colors.text, fontFamily: fonts.bodyBold }]}>
          {phase === 'idle' ? '4-7-8 breathing' : PHASE_LABELS[phase]}
        </Text>
      </View>
      {phase !== 'idle' && (
        <Text style={[styles.cycleLabel, { color: colors.muted, fontFamily: fonts.bodySemiBold }]}>
          Cycle {cycle} of {TOTAL_CYCLES}
        </Text>
      )}
      <Pressable
        style={[styles.button, { backgroundColor: phase === 'idle' ? colors.secondary : colors.danger }]}
        onPress={phase === 'idle' ? start : stop}>
        <Text
          style={[
            styles.buttonLabel,
            { fontFamily: fonts.bodyBold, color: phase === 'idle' ? colors.onSecondary : colors.onDanger },
          ]}>
          {phase === 'idle' ? 'Start breathing exercise' : 'Stop'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 12,
  },
  circleWrap: {
    width: 170,
    height: 170,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleOuter: {
    position: 'absolute',
    width: 168,
    height: 168,
    borderRadius: 84,
    borderWidth: 1,
  },
  circle: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 2,
  },
  phaseLabel: {
    fontSize: 15,
    textAlign: 'center',
  },
  cycleLabel: {
    fontSize: 13,
  },
  button: {
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 24,
  },
  buttonLabel: {
    fontSize: 15,
  },
});
