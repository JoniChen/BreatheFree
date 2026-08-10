import { COPING_SCRIPTS } from '@/src/lib/copingScripts';
import { CravingEvent, CravingTrigger } from '@/src/types';

export function getTriggerLabel(trigger: CravingTrigger): string {
  return COPING_SCRIPTS.find((s) => s.trigger === trigger)?.label ?? trigger;
}

export function getResistedRate(log: CravingEvent[]): number {
  if (log.length === 0) return 0;
  const resisted = log.filter((e) => e.resisted).length;
  return Math.round((resisted / log.length) * 100);
}

// Log is stored newest-first; count consecutive resisted entries from the top.
export function getCurrentStreak(log: CravingEvent[]): number {
  let streak = 0;
  for (const event of log) {
    if (!event.resisted) break;
    streak += 1;
  }
  return streak;
}

export function getMostCommonTrigger(log: CravingEvent[]): CravingTrigger | null {
  if (log.length === 0) return null;
  const counts = new Map<CravingTrigger, number>();
  for (const event of log) {
    counts.set(event.trigger, (counts.get(event.trigger) ?? 0) + 1);
  }
  let best: CravingTrigger | null = null;
  let bestCount = 0;
  for (const [trigger, count] of counts) {
    if (count > bestCount) {
      best = trigger;
      bestCount = count;
    }
  }
  return best;
}

type TimeOfDay = 'Morning' | 'Afternoon' | 'Evening' | 'Night';

function bucketForHour(hour: number): TimeOfDay {
  if (hour >= 5 && hour < 12) return 'Morning';
  if (hour >= 12 && hour < 17) return 'Afternoon';
  if (hour >= 17 && hour < 21) return 'Evening';
  return 'Night';
}

export function getMostCommonTimeOfDay(log: CravingEvent[]): TimeOfDay | null {
  if (log.length === 0) return null;
  const counts = new Map<TimeOfDay, number>();
  for (const event of log) {
    const bucket = bucketForHour(new Date(event.timestamp).getHours());
    counts.set(bucket, (counts.get(bucket) ?? 0) + 1);
  }
  let best: TimeOfDay | null = null;
  let bestCount = 0;
  for (const [bucket, count] of counts) {
    if (count > bestCount) {
      best = bucket;
      bestCount = count;
    }
  }
  return best;
}

export function formatRelativeTime(timestamp: string, now: Date = new Date()): string {
  const diffMs = now.getTime() - new Date(timestamp).getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString();
}
