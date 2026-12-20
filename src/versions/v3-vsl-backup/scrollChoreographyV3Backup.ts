// Exact v3-vsl-backup snapshot of scrollChoreography.ts (560vh timing: entry 0..0.16, peek 0.88..1.00)
export interface Card3DState {
  x: number;
  y: number;
  z: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  scale: number;
  opacity: number;
  zIndex: number;
}

export interface SplitTextState {
  leftX: number;
  leftY: number;
  rightX: number;
  rightY: number;
  opacity: number;
  captionOpacity: number;
}

export interface ScrollPhase {
  id: string;
  number: string;
  label: string;
  targetProgress: number;
  rangeStart: number;
  rangeEnd: number;
}

export const SCROLL_PHASES_V3_BACKUP: ScrollPhase[] = [
  { id: 'split-drift', number: '01', label: 'Split Drift', targetProgress: 0.14, rangeStart: 0.0, rangeEnd: 0.18 },
  { id: 'arc-sweep', number: '02', label: '3D Arc Sweep', targetProgress: 0.36, rangeStart: 0.18, rangeEnd: 0.50 },
  { id: 'ribbon-lift', number: '03', label: 'Ribbon Lift', targetProgress: 0.56, rangeStart: 0.50, rangeEnd: 0.64 },
  { id: 'grid-lock', number: '04', label: 'Grid Lock', targetProgress: 0.92, rangeStart: 0.64, rangeEnd: 1.0 },
];

export const TRACK_HEIGHT_CLASS_V3_BACKUP = 'h-[560vh]';
export const SPLIT_ENTRY_WINDOW_V3_BACKUP = { start: 0.0, end: 0.16 } as const;
export const RIBBON_WINDOW_V3_BACKUP = { start: 0.08, end: 0.52 } as const;
export const PEEK_WINDOW_V3_BACKUP = { start: 0.88, stagger: 0.01, duration: 0.065 } as const;
