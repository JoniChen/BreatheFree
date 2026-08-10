import { Ionicons } from '@expo/vector-icons';

import { CravingTrigger } from '@/src/types';

export type CopingScript = {
  trigger: CravingTrigger;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  why: string;
  actions: string[];
};

export const COPING_SCRIPTS: CopingScript[] = [
  {
    trigger: 'stress',
    label: 'Feeling stressed',
    icon: 'sad-outline',
    why: "Nicotine feels like a stress reliever, but it's really just relieving the withdrawal it caused in the first place. The underlying stress passes on its own either way.",
    actions: [
      'Take 10 slow breaths, making the exhale longer than the inhale',
      "Name the actual stressor out loud — a cigarette won't resolve it, it just distracts for 3 minutes",
      'Step outside or open a window for a change of scenery',
    ],
  },
  {
    trigger: 'social',
    label: 'Socializing',
    icon: 'people',
    why: 'Alcohol lowers inhibition and smoking is tightly linked to social rituals — the urge here is about habit and environment, not need.',
    actions: [
      'Hold your drink or a snack in the hand you’d usually smoke with',
      'Step away from the smoking area for 2 minutes rather than standing in it',
      'Text someone who supports your quit for a moment of accountability',
    ],
  },
  {
    trigger: 'afterMeal',
    label: 'After a meal',
    icon: 'restaurant',
    why: 'The after-meal cigarette is one of the strongest learned habits there is — your brain expects a specific next step.',
    actions: [
      'Brush your teeth or chew gum right away to signal "done"',
      'Get up and take a short walk instead of staying seated',
      'Drink a glass of water slowly',
    ],
  },
  {
    trigger: 'workBreak',
    label: 'Work break',
    icon: 'briefcase',
    why: 'Cigarette breaks were often your only sanctioned pause — the craving may really be a craving for the break itself, not the nicotine.',
    actions: [
      'Take the break anyway, just without the cigarette — stretch or step outside',
      'Do the breathing exercise below instead',
      'Message a coworker instead of heading to the smoking spot alone',
    ],
  },
  {
    trigger: 'driving',
    label: 'Driving',
    icon: 'car',
    why: 'Smoking while driving is a strong habit loop — your hands want something to do and the monotony looks for a stimulus.',
    actions: [
      'Keep sugar-free gum or a stress ball in the car for your hands',
      'Put on a song or podcast you love to redirect your focus',
      'Crack the window for fresh air instead',
    ],
  },
  {
    trigger: 'boredom',
    label: 'Boredom',
    icon: 'time',
    why: 'Idle moments used to default to a cigarette. What you’re craving is stimulation, not nicotine.',
    actions: [
      'Do one 60-second task — dishes, a text you owe, a stretch',
      'Switch rooms or step into a different environment',
      'Use the breathing exercise below to fill the next 2 minutes',
    ],
  },
  {
    trigger: 'coffee',
    label: 'With coffee',
    icon: 'cafe',
    why: 'Coffee and cigarettes are one of the most tightly paired habits — caffeine even changes how nicotine is metabolized, reinforcing the link.',
    actions: [
      'Switch the cup to the hand you’d usually smoke with',
      'Finish the coffee somewhere new — a different seat, or outside',
      'Try the breathing exercise below while the coffee is still hot',
    ],
  },
];

export function getCopingScript(trigger: CravingTrigger): CopingScript {
  const script = COPING_SCRIPTS.find((s) => s.trigger === trigger);
  if (!script) throw new Error(`No coping script for trigger: ${trigger}`);
  return script;
}
