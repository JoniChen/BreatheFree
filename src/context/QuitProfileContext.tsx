import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import * as storage from '@/src/lib/storage';
import { CravingEvent, QuitProfile } from '@/src/types';

type QuitProfileContextValue = {
  profile: QuitProfile | null;
  cravingLog: CravingEvent[];
  isLoading: boolean;
  setProfile: (profile: QuitProfile) => Promise<void>;
  logCraving: (event: CravingEvent) => Promise<void>;
  resetAllData: () => Promise<void>;
};

const QuitProfileContext = createContext<QuitProfileContextValue | undefined>(undefined);

export function QuitProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfileState] = useState<QuitProfile | null>(null);
  const [cravingLog, setCravingLog] = useState<CravingEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [loadedProfile, loadedLog] = await Promise.all([
        storage.loadQuitProfile(),
        storage.loadCravingLog(),
      ]);
      setProfileState(loadedProfile);
      setCravingLog(loadedLog);
      setIsLoading(false);
    })();
  }, []);

  const setProfile = useCallback(async (next: QuitProfile) => {
    await storage.saveQuitProfile(next);
    setProfileState(next);
  }, []);

  const logCraving = useCallback(async (event: CravingEvent) => {
    const next = await storage.appendCravingEvent(event);
    setCravingLog(next);
  }, []);

  const resetAllData = useCallback(async () => {
    await storage.clearAllData();
    setProfileState(null);
    setCravingLog([]);
  }, []);

  const value = useMemo(
    () => ({ profile, cravingLog, isLoading, setProfile, logCraving, resetAllData }),
    [profile, cravingLog, isLoading, setProfile, logCraving, resetAllData]
  );

  return <QuitProfileContext.Provider value={value}>{children}</QuitProfileContext.Provider>;
}

export function useQuitProfile() {
  const ctx = useContext(QuitProfileContext);
  if (!ctx) {
    throw new Error('useQuitProfile must be used within a QuitProfileProvider');
  }
  return ctx;
}
