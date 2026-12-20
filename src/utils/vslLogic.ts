export interface VslChapterBounds {
  id: string;
  startSec: number;
  endSec: number;
}

export interface VslApplicationInput {
  fullName: string;
  email: string;
  brand: string;
  scope: string;
  budget: string;
  slot: string;
  notes: string;
}

export interface VslValidationResult {
  valid: boolean;
  error: string | null;
  field?: keyof VslApplicationInput;
}

export const VSL_TOTAL_DURATION_SEC = 258; // 04:18

export function clampSeconds(seconds: number, totalSec = VSL_TOTAL_DURATION_SEC): number {
  if (!Number.isFinite(seconds)) return 0;
  return Math.min(totalSec, Math.max(0, seconds));
}

export function formatVslClock(seconds: number): string {
  const safe = Math.floor(clampSeconds(seconds));
  const mins = String(Math.floor(safe / 60)).padStart(2, '0');
  const secs = String(safe % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

export function resolveActiveChapterIndex(
  currentSec: number,
  chapters: readonly VslChapterBounds[]
): number {
  if (chapters.length === 0) return 0;
  const clamped = clampSeconds(currentSec);
  for (let i = 0; i < chapters.length; i++) {
    const ch = chapters[i];
    if (clamped >= ch.startSec && clamped < ch.endSec) {
      return i;
    }
  }
  return chapters.length - 1;
}

export function computeVslProgressPercent(
  currentSec: number,
  totalSec = VSL_TOTAL_DURATION_SEC
): number {
  if (totalSec <= 0) return 0;
  return Number(((clampSeconds(currentSec, totalSec) / totalSec) * 100).toFixed(2));
}

export function validateVslApplication(
  input: VslApplicationInput
): VslValidationResult {
  if (!input.fullName.trim()) {
    return {
      valid: false,
      error: 'Please enter your full name.',
      field: 'fullName',
    };
  }

  const emailTrimmed = input.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailTrimmed || !emailPattern.test(emailTrimmed)) {
    return {
      valid: false,
      error: 'Please enter a valid work email address.',
      field: 'email',
    };
  }

  if (!input.brand.trim()) {
    return {
      valid: false,
      error: 'Please enter your brand, label, or production house.',
      field: 'brand',
    };
  }

  if (!input.slot.trim()) {
    return {
      valid: false,
      error: 'Please choose a preferred briefing call window.',
      field: 'slot',
    };
  }

  if (input.notes.trim().length < 15) {
    return {
      valid: false,
      error: 'Share at least a brief sentence about your upcoming campaign or launch window.',
      field: 'notes',
    };
  }

  return { valid: true, error: null };
}
