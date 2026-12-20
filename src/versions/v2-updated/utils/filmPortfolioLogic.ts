export interface FolderRevealState {
  /** 0 = closed, 1 = fully opened revealing slide-out preview card */
  openAmount: number;
  /** Upward slide translation in px for the preview card inside the folder */
  cardTranslateY: number;
  /** Front flap downward tilt in degrees */
  flapRotateX: number;
  /** Subtle folder scale elevation */
  cardOpacity: number;
}

export interface DotMatrixCell {
  col: number;
  row: number;
  intensity: 0 | 1 | 2 | 3;
}

export interface BookingInquiryInput {
  name: string;
  email: string;
  projectType: string;
  brief: string;
}

export interface ValidationResult {
  valid: boolean;
  error: string | null;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Computes smooth hero stacked-folder animation driven by either hover/pin OR scroll progress.
 */
export function computeFolderRevealState(
  isHovered: boolean,
  isPinnedOpen: boolean,
  scrollRatio: number
): FolderRevealState {
  const scrollOpen = clamp((scrollRatio - 0.04) / 0.34, 0, 1);
  const openAmount = isHovered || isPinnedOpen ? 1 : scrollOpen;

  return {
    openAmount: Number(openAmount.toFixed(3)),
    cardTranslateY: Number((-openAmount * 186).toFixed(1)),
    flapRotateX: Number((openAmount * 24).toFixed(1)),
    cardOpacity: Number((0.4 + openAmount * 0.6).toFixed(3)),
  };
}

/**
 * Generates deterministic pixel-art / dot-matrix iconography for the 3 staggered milestone cards:
 * - 'wave': rising cinema frame density wave (views/screenings)
 * - 'laurel': tiered festival pyramid lattice (awards/laurels)
 * - 'aperture': circular cinema iris dot-matrix (productions)
 */
export function generateMilestoneDotMatrix(
  variant: 'wave' | 'laurel' | 'aperture',
  cols = 17,
  rows = 11
): DotMatrixCell[] {
  const cells: DotMatrixCell[] = [];
  const cx = (cols - 1) / 2;
  const cy = (rows - 1) / 2;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      let intensity: 0 | 1 | 2 | 3 = 0;

      if (variant === 'wave') {
        const waveHeight =
          2.2 +
          Math.sin(col * 0.52) * 2.1 +
          Math.cos(col * 0.24) * 1.4 +
          (col / cols) * 3.8;
        const fromBottom = rows - 1 - row;
        if (fromBottom <= waveHeight) {
          const edgeDist = waveHeight - fromBottom;
          if (edgeDist < 1.1) intensity = 3;
          else if (edgeDist < 2.8) intensity = 2;
          else intensity = (col + row) % 2 === 0 ? 2 : 1;
        }
      } else if (variant === 'laurel') {
        const fromBottom = rows - 1 - row;
        const halfSpan = Math.max(0, 7.5 - fromBottom * 0.85);
        const dx = Math.abs(col - cx);
        if (dx <= halfSpan && row >= 1) {
          if (dx >= halfSpan - 1.2) intensity = 3;
          else if ((col + row) % 2 === 0) intensity = 2;
          else intensity = 1;
        }
      } else {
        // 'aperture' circular cinema iris ring
        const dx = (col - cx) / 1.15;
        const dy = row - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist >= 2.2 && dist <= 5.2) {
          if (Math.abs(dist - 3.7) < 0.85) intensity = 3;
          else if (Math.abs(dist - 3.7) < 1.35) intensity = 2;
          else intensity = 1;
        } else if (dist < 1.1) {
          intensity = 2;
        }
      }

      cells.push({ col, row, intensity });
    }
  }

  return cells;
}

export function validateNewsletterEmail(email: string): ValidationResult {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter an email address.' };
  }
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!pattern.test(trimmed)) {
    return { valid: false, error: 'Enter a valid email address (e.g. producer@studio.com).' };
  }
  return { valid: true, error: null };
}

export function validateBookingInquiry(input: BookingInquiryInput): ValidationResult {
  if (!input.name.trim()) {
    return { valid: false, error: 'Please enter your name or production company.' };
  }
  const emailCheck = validateNewsletterEmail(input.email);
  if (!emailCheck.valid) {
    return emailCheck;
  }
  if (!input.brief.trim() || input.brief.trim().length < 12) {
    return {
      valid: false,
      error: 'Please share a brief overview of your project (at least 12 characters).',
    };
  }
  return { valid: true, error: null };
}
