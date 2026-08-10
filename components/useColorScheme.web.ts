import { useEffect, useState } from 'react';
import { useColorScheme as useColorSchemeCore } from 'react-native';

import { useThemePreference } from '@/src/context/ThemePreferenceContext';

// The default React Native styling doesn't support server rendering, so the
// first client render must match the server's ('light') to avoid a hydration
// mismatch — then we swap to the real system scheme once mounted.
export function useColorScheme() {
  const { preference } = useThemePreference();
  const systemScheme = useColorSchemeCore() ?? 'light';
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const resolvedSystemScheme = mounted ? systemScheme : 'light';
  return preference === 'system' ? resolvedSystemScheme : preference;
}
