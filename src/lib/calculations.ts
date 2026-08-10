import { QuitProfile } from '@/src/types';

const MINUTE_MS = 60 * 1000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

export function getElapsedMs(quitDateTime: string, now: Date = new Date()): number {
  return Math.max(0, now.getTime() - new Date(quitDateTime).getTime());
}

export function getCigsAvoided(profile: QuitProfile, now: Date = new Date()): number {
  const elapsedMs = getElapsedMs(profile.quitDateTime, now);
  const msPerCig = DAY_MS / profile.cigsPerDay;
  return Math.floor(elapsedMs / msPerCig);
}

export function getMoneySavedILS(profile: QuitProfile, now: Date = new Date()): number {
  const cigsAvoided = getCigsAvoided(profile, now);
  const pricePerCig = profile.pricePerPackILS / profile.cigsPerPack;
  return cigsAvoided * pricePerCig;
}

export function formatILS(amount: number): string {
  return new Intl.NumberFormat('he-IL', {
    style: 'currency',
    currency: 'ILS',
    maximumFractionDigits: 0,
  }).format(amount);
}

export type ElapsedBreakdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

export function getElapsedBreakdown(quitDateTime: string, now: Date = new Date()): ElapsedBreakdown {
  const elapsedMs = getElapsedMs(quitDateTime, now);
  const totalSeconds = Math.floor(elapsedMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}
