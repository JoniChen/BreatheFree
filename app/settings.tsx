import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text, View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { fonts } from '@/constants/Typography';
import ConfirmDialog from '@/src/components/ConfirmDialog';
import ProfileForm from '@/src/components/ProfileForm';
import { useQuitProfile } from '@/src/context/QuitProfileContext';
import { useThemePreference } from '@/src/context/ThemePreferenceContext';
import { ThemePreference } from '@/src/types';

const THEME_OPTIONS: { value: ThemePreference; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { value: 'system', label: 'System', icon: 'phone-portrait-outline' },
  { value: 'light', label: 'Light', icon: 'sunny-outline' },
  { value: 'dark', label: 'Dark', icon: 'moon-outline' },
];

export default function SettingsScreen() {
  const { profile, setProfile, resetAllData } = useQuitProfile();
  const { preference, setPreference } = useThemePreference();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [resetDialogVisible, setResetDialogVisible] = useState(false);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 24}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 16 }]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive">
        <View style={styles.headerRow}>
          <Text style={[styles.title, { color: colors.text, fontFamily: fonts.display }]}>
            Settings
          </Text>
          <Pressable
            accessibilityLabel="Close"
            style={[styles.closeButton, { backgroundColor: colors.card2 }]}
            onPress={() => router.back()}>
            <Ionicons name="close" size={20} color={colors.text} />
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.primary }]}>APPEARANCE</Text>
          <View style={[styles.themeRow, { backgroundColor: colors.card2 }]}>
            {THEME_OPTIONS.map((option) => {
              const selected = preference === option.value;
              return (
                <Pressable
                  key={option.value}
                  style={[styles.themeOption, selected && { backgroundColor: colors.primary }]}
                  onPress={() => setPreference(option.value)}>
                  <Ionicons
                    name={option.icon}
                    size={18}
                    color={selected ? colors.onPrimary : colors.muted}
                  />
                  <Text
                    style={[
                      styles.themeOptionLabel,
                      { color: selected ? colors.onPrimary : colors.muted, fontFamily: fonts.bodySemiBold },
                    ]}>
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.primary }]}>YOUR QUIT PROFILE</Text>
          {profile && <ProfileForm initial={profile} submitLabel="Save changes" onSubmit={setProfile} />}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.danger }]}>DANGER ZONE</Text>
          <Pressable
            style={[styles.resetButton, { backgroundColor: colors.danger }]}
            onPress={() => setResetDialogVisible(true)}>
            <Text style={[styles.resetButtonLabel, { color: colors.onDanger, fontFamily: fonts.bodySemiBold }]}>
              Reset all data
            </Text>
          </Pressable>
        </View>
      </ScrollView>

      <ConfirmDialog
        visible={resetDialogVisible}
        title="Reset all data?"
        message="This clears your quit profile and craving history from this device. This cannot be undone."
        confirmLabel="Reset"
        destructive
        onCancel={() => setResetDialogVisible(false)}
        onConfirm={() => {
          setResetDialogVisible(false);
          resetAllData();
        }}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: 20,
    paddingBottom: 60,
    gap: 28,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 26,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    gap: 14,
  },
  sectionLabel: {
    fontSize: 12.5,
    fontFamily: fonts.bodyBold,
    letterSpacing: 0.8,
  },
  resetButton: {
    borderRadius: 999,
    paddingVertical: 16,
    alignItems: 'center',
  },
  resetButtonLabel: {
    fontSize: 16,
  },
  themeRow: {
    flexDirection: 'row',
    borderRadius: 14,
    padding: 4,
    gap: 4,
  },
  themeOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 10,
    paddingVertical: 10,
  },
  themeOptionLabel: {
    fontSize: 13,
  },
});
