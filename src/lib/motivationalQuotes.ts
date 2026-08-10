export const MOTIVATIONAL_QUOTES: string[] = [
  "Every cigarette you don't smoke is doing you good.",
  'Cravings pass whether you smoke or not — ride it out.',
  "You're not giving something up. You're getting your freedom back.",
  'Each smoke-free hour rebuilds something a cigarette would have taken.',
  'The urge lasts minutes. Regret lasts longer. Choose minutes.',
  "One day at a time — you've already proven you can do this.",
  'Your lungs are healing right now, even while you read this.',
  'You are stronger than the craving. You already have been, every time before.',
  'Think about why you started this — that reason is still worth it.',
  'Progress, not perfection. Keep going.',
  'The best time to not smoke was yesterday. The next best time is now.',
  'Every shekel you save is proof this is working.',
  'You quit for a reason. That reason hasn’t changed.',
  'Breathe in. Breathe out. That craving is already fading.',
  "Future you is grateful for what you're doing right now.",
  'This moment of discomfort is temporary. Your health gains are not.',
  "You've already survived every craving you've ever had — 100% success rate.",
  'Small wins add up to a completely different life.',
  'Nobody said it would be easy. They said it would be worth it.',
  'You are not missing out — you are moving on.',
];

export function getQuoteOfTheDay(date: Date = new Date()): string {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (24 * 60 * 60 * 1000));
  return MOTIVATIONAL_QUOTES[dayOfYear % MOTIVATIONAL_QUOTES.length];
}
