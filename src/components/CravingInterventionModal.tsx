import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { fonts } from '@/constants/Typography';
import { COPING_SCRIPTS } from '@/src/lib/copingScripts';
import { CravingTrigger } from '@/src/types';

const INSTANT_OPTION_TRIGGERS: CravingTrigger[] = ['afterMeal', 'stress', 'coffee', 'social'];

type Props = {
  visible: boolean;
  onClose: () => void;
  onEmergencyChat: () => void;
  onSelectTrigger: (trigger: CravingTrigger) => void;
};

export default function CravingInterventionModal({
  visible,
  onClose,
  onEmergencyChat,
  onSelectTrigger,
}: Props) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];
  const instantOptions = COPING_SCRIPTS.filter((s) => INSTANT_OPTION_TRIGGERS.includes(s.trigger));

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={[styles.card, { backgroundColor: colors.card }]} onPress={() => {}}>
          <Pressable
            accessibilityLabel="Close"
            style={[styles.closeButton, { backgroundColor: colors.card2 }]}
            onPress={onClose}>
            <Ionicons name="close" size={20} color={colors.muted} />
          </Pressable>

          <View style={styles.header}>
            <View style={[styles.iconCircle, { backgroundColor: colors.card2 }]}>
              <Ionicons name="body-outline" size={30} color={colors.primary} />
            </View>
            <Text style={[styles.headline, { color: colors.text, fontFamily: fonts.headingSemiBold }]}>
              You do not really need a cigarette right now. You are stronger than this urge.
            </Text>
            <Text style={[styles.subtitle, { color: colors.muted }]}>
              Let's find a better way to cope.
            </Text>
          </View>

          <View style={styles.actions}>
            <Pressable
              style={[styles.emergencyButton, { backgroundColor: colors.primaryContainer }]}
              onPress={onEmergencyChat}>
              <Ionicons name="chatbubble" size={18} color={colors.onPrimaryContainer} />
              <Text
                style={[
                  styles.emergencyButtonText,
                  { color: colors.onPrimaryContainer, fontFamily: fonts.headingSemiBold },
                ]}>
                Emergency Chat
              </Text>
            </Pressable>

            <View style={styles.optionsSection}>
              <Text style={[styles.optionsLabel, { color: colors.muted }]}>INSTANT OPTIONS</Text>
              <View style={styles.optionsGrid}>
                {instantOptions.map((option) => (
                  <Pressable
                    key={option.trigger}
                    testID={`intervention-trigger-${option.trigger}`}
                    style={[styles.optionItem, { backgroundColor: colors.background, borderColor: colors.border }]}
                    onPress={() => onSelectTrigger(option.trigger)}>
                    <Ionicons name={option.icon} size={18} color={colors.secondary} />
                    <Text style={[styles.optionLabel, { color: colors.text }]}>{option.label}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(10, 15, 13, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 28,
    overflow: 'hidden',
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  header: {
    alignItems: 'center',
    gap: 12,
    paddingTop: 32,
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headline: {
    fontSize: 19,
    lineHeight: 25,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
  },
  actions: {
    paddingHorizontal: 24,
    paddingBottom: 28,
    gap: 20,
  },
  emergencyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderRadius: 14,
    paddingVertical: 15,
  },
  emergencyButtonText: {
    fontSize: 16,
  },
  optionsSection: {
    gap: 10,
  },
  optionsLabel: {
    fontSize: 11.5,
    fontFamily: fonts.bodySemiBold,
    letterSpacing: 0.8,
    textAlign: 'center',
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  optionItem: {
    width: '47%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  optionLabel: {
    fontSize: 13,
    fontFamily: fonts.bodyMedium,
    flexShrink: 1,
  },
});
