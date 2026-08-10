const MIN = 60 * 1000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const YEAR = 365 * DAY;

export type Milestone = {
  id: string;
  offsetMs: number;
  title: string;
  description: string;
};

export const MILESTONES: Milestone[] = [
  { id: '20min', offsetMs: 20 * MIN, title: '20 minutes', description: 'Your heart rate and blood pressure start to drop.' },
  { id: '12hr', offsetMs: 12 * HOUR, title: '12 hours', description: 'Carbon monoxide level in your blood drops to normal.' },
  { id: '24hr', offsetMs: 24 * HOUR, title: '24 hours', description: 'Your risk of a heart attack begins to decrease.' },
  { id: '48hr', offsetMs: 48 * HOUR, title: '48 hours', description: 'Nerve endings regrow — your sense of smell and taste improve.' },
  { id: '72hr', offsetMs: 72 * HOUR, title: '72 hours', description: 'Bronchial tubes relax; breathing feels easier and energy increases.' },
  { id: '2wk', offsetMs: 14 * DAY, title: '2 weeks', description: 'Circulation improves and lung function increases.' },
  { id: '1mo', offsetMs: 30 * DAY, title: '1 month', description: 'Coughing and shortness of breath continue to decrease.' },
  { id: '3mo', offsetMs: 90 * DAY, title: '3 months', description: 'Lung function keeps improving significantly.' },
  { id: '9mo', offsetMs: 270 * DAY, title: '9 months', description: 'Cilia in your lungs regrow, cutting infection risk and boosting energy.' },
  { id: '1yr', offsetMs: YEAR, title: '1 year', description: "Your risk of coronary heart disease is about half a smoker's." },
  { id: '5yr', offsetMs: 5 * YEAR, title: '5 years', description: 'Stroke risk falls to close to that of a non-smoker.' },
  { id: '10yr', offsetMs: 10 * YEAR, title: '10 years', description: "Lung cancer death rate is about half that of a smoker's." },
  { id: '15yr', offsetMs: 15 * YEAR, title: '15 years', description: "Risk of coronary heart disease matches a non-smoker's." },
];

export type MilestoneProgress = Milestone & {
  achieved: boolean;
  progress: number; // 0-1 toward this milestone
};

export function getMilestoneProgress(
  quitDateTime: string,
  now: Date = new Date()
): MilestoneProgress[] {
  const elapsedMs = Math.max(0, now.getTime() - new Date(quitDateTime).getTime());
  return MILESTONES.map((m) => ({
    ...m,
    achieved: elapsedMs >= m.offsetMs,
    progress: Math.min(1, elapsedMs / m.offsetMs),
  }));
}

export function getNextMilestone(
  quitDateTime: string,
  now: Date = new Date()
): MilestoneProgress | null {
  return getMilestoneProgress(quitDateTime, now).find((m) => !m.achieved) ?? null;
}
