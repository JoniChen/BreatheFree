import AsyncStorage from '@react-native-async-storage/async-storage';

import { CravingEvent, QuitProfile, ThemePreference } from '@/src/types';

const KEYS = {
  quitProfile: '@quit_profile',
  cravingLog: '@craving_log',
  themePreference: '@theme_preference',
} as const;

export async function loadQuitProfile(): Promise<QuitProfile | null> {
  const raw = await AsyncStorage.getItem(KEYS.quitProfile);
  return raw ? (JSON.parse(raw) as QuitProfile) : null;
}

export async function saveQuitProfile(profile: QuitProfile): Promise<void> {
  await AsyncStorage.setItem(KEYS.quitProfile, JSON.stringify(profile));
}

export async function loadCravingLog(): Promise<CravingEvent[]> {
  const raw = await AsyncStorage.getItem(KEYS.cravingLog);
  return raw ? (JSON.parse(raw) as CravingEvent[]) : [];
}

export async function appendCravingEvent(event: CravingEvent): Promise<CravingEvent[]> {
  const log = await loadCravingLog();
  const next = [event, ...log];
  await AsyncStorage.setItem(KEYS.cravingLog, JSON.stringify(next));
  return next;
}

export async function clearAllData(): Promise<void> {
  await AsyncStorage.multiRemove([KEYS.quitProfile, KEYS.cravingLog]);
}

export async function loadThemePreference(): Promise<ThemePreference | null> {
  const raw = await AsyncStorage.getItem(KEYS.themePreference);
  return raw === 'system' || raw === 'light' || raw === 'dark' ? raw : null;
}

export async function saveThemePreference(preference: ThemePreference): Promise<void> {
  await AsyncStorage.setItem(KEYS.themePreference, preference);
}
