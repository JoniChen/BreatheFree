import { Ionicons } from '@expo/vector-icons';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text, View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { fonts } from '@/constants/Typography';
import ProfileForm from '@/src/components/ProfileForm';
import { useQuitProfile } from '@/src/context/QuitProfileContext';

export default function OnboardingScreen() {
  const { setProfile } = useQuitProfile();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 24}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 24 }]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive">
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <Ionicons name="leaf" size={26} color={colors.primary} />
            <Text style={[styles.wordmark, { color: colors.primary, fontFamily: fonts.headingSemiBold }]}>
              BreatheFree
            </Text>
          </View>
          <Text style={[styles.title, { color: colors.text, fontFamily: fonts.headingBold }]}>
            Let's get started
          </Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>
            Tell us a little about your journey so we can personalize your experience.
          </Text>
        </View>
        <ProfileForm submitLabel="Start My Journey" onSubmit={setProfile} showPackSize={false} />
        <Text style={[styles.footnote, { color: colors.muted }]}>
          You can always update this later in settings.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: 24,
    paddingBottom: 48,
    gap: 24,
  },
  header: {
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  wordmark: {
    fontSize: 22,
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
  },
  footnote: {
    fontSize: 12.5,
    textAlign: 'center',
    marginTop: -8,
  },
});
