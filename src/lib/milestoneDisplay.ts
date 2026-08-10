import { Ionicons } from '@expo/vector-icons';

import { MilestoneProgress } from '@/src/lib/milestones';

const ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  '20min': 'heart',
  '12hr': 'water',
  '24hr': 'pulse',
  '48hr': 'restaurant',
  '72hr': 'body',
  '2wk': 'fitness',
  '1mo': 'cloud-outline',
  '3mo': 'leaf',
  '9mo': 'shield-checkmark',
  '1yr': 'heart-half',
  '5yr': 'body',
  '10yr': 'ribbon',
  '15yr': 'trophy',
};

export function getMilestoneIcon(id: string): keyof typeof Ionicons.glyphMap {
  return ICONS[id] ?? 'checkmark-circle';
}

export type MilestoneCategoryColors = {
  badgeBg: string;
  badgeFg: string;
  statusText: string;
  barFill: string;
};

// Rotates through the primary/secondary/tertiary category treatment Stitch
// uses across its milestone cards (oxygen=primary, taste&smell=secondary,
// lung=neutral-surface+tertiary) rather than a flat achieved/not palette.
export function getMilestoneCategoryColors(
  index: number,
  colors: {
    primaryContainer: string;
    onPrimaryContainer: string;
    secondaryContainer: string;
    onSecondaryContainer: string;
    cardHigh: string;
    tertiary: string;
    primary: string;
    secondary: string;
  }
): MilestoneCategoryColors {
  const variant = index % 3;
  if (variant === 0) {
    return {
      badgeBg: colors.primaryContainer,
      badgeFg: colors.onPrimaryContainer,
      statusText: colors.primary,
      barFill: colors.primary,
    };
  }
  if (variant === 1) {
    return {
      badgeBg: colors.secondaryContainer,
      badgeFg: colors.onSecondaryContainer,
      statusText: colors.secondary,
      barFill: colors.secondary,
    };
  }
  return {
    badgeBg: colors.cardHigh,
    badgeFg: colors.tertiary,
    statusText: colors.tertiary,
    barFill: colors.tertiary,
  };
}

export function getStatusLabel(m: MilestoneProgress): string {
  if (m.achieved) return 'Achieved';
  if (m.progress < 0.33) return 'Early Stages';
  if (m.progress < 0.66) return 'In Progress';
  return 'Almost There';
}

export function formatDuration(ms: number): string {
  const abs = Math.max(0, ms);
  const minutes = Math.round(abs / 60000);
  if (minutes < 60) return `${Math.max(minutes, 1)} min`;
  const hours = Math.round(abs / 3600000);
  if (hours < 48) return `${hours} hr`;
  const days = Math.round(abs / 86400000);
  if (days < 90) return `${days}d`;
  const months = Math.round(abs / (86400000 * 30));
  if (months < 24) return `${months}mo`;
  const years = Math.round(abs / (86400000 * 365));
  return `${years}yr`;
}

export function getTimeBadge(m: MilestoneProgress, elapsedMs: number): string {
  if (m.achieved) {
    return `${formatDuration(elapsedMs - m.offsetMs)} ago`;
  }
  return `in ${formatDuration(m.offsetMs - elapsedMs)}`;
}
