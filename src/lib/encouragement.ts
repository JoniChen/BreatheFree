export function getGreeting(name?: string): string {
  const hour = new Date().getHours();
  const timeGreeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  return name ? `${timeGreeting}, ${name}.` : `${timeGreeting}.`;
}

export function getEncouragementLine(daysElapsed: number): string {
  if (daysElapsed < 1) return "You're just getting started. Every hour counts.";
  if (daysElapsed < 7) return "You're doing incredibly well. Keep breathing.";
  if (daysElapsed < 30) return 'A full week and counting — your body is healing.';
  if (daysElapsed < 365) return "Look how far you've come. Keep going.";
  return "A year and beyond — you've truly rebuilt this.";
}

export function getStrongLabel(daysElapsed: number): string {
  if (daysElapsed < 1) return 'Just Getting Started';
  if (daysElapsed < 14) return `${daysElapsed} Day${daysElapsed === 1 ? '' : 's'} Strong`;
  if (daysElapsed < 60) {
    const weeks = Math.floor(daysElapsed / 7);
    return `${weeks} Week${weeks === 1 ? '' : 's'} Strong`;
  }
  if (daysElapsed < 730) {
    const months = Math.floor(daysElapsed / 30);
    return `${months} Month${months === 1 ? '' : 's'} Strong`;
  }
  const years = Math.floor(daysElapsed / 365);
  return `${years} Year${years === 1 ? '' : 's'} Strong`;
}
