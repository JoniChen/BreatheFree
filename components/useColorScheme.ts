import { useColorScheme as useColorSchemeCore } from 'react-native';

import { useThemePreference } from '@/src/context/ThemePreferenceContext';

export const useColorScheme = () => {
  const { preference } = useThemePreference();
  const systemScheme = useColorSchemeCore() ?? 'light';
  return preference === 'system' ? systemScheme : preference;
};
