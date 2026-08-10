export type QuitProfile = {
  name?: string;
  quitDateTime: string; // ISO timestamp
  cigsPerDay: number;
  cigsPerPack: number;
  pricePerPackILS: number;
};

export type CravingTrigger =
  | 'stress'
  | 'social'
  | 'afterMeal'
  | 'workBreak'
  | 'driving'
  | 'boredom'
  | 'coffee';

export type CravingEvent = {
  id: string;
  timestamp: string; // ISO timestamp
  trigger: CravingTrigger;
  intensity: 1 | 2 | 3 | 4 | 5;
  resisted: boolean;
};

export type ThemePreference = 'system' | 'light' | 'dark';
