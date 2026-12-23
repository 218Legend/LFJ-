import { SOCIAL_REELS } from './socialReels';

/** The idea behind each reel, as written on its note. Same order as SOCIAL_REELS. */
const NOTES: { idea: string; frame: number }[] = [
  { idea: 'Come in, I’ll show you round', frame: 1 },
  { idea: '10k barber vs 2k barber', frame: 0 },
  { idea: 'Is your barber still cutting in a shed?', frame: 0 },
  { idea: 'Film the training day', frame: 4 },
  { idea: 'She wants curtain bangs. He can’t do that.', frame: 0 },
  { idea: 'Leave cash on the doormat. Wait.', frame: 1 },
  { idea: 'How not to annoy your barber', frame: 0 },
];

export interface HowIdea {
  idea: string;
  /** Which of the 8 stills is shown first in week 3 */
  frame: number;
  /** 8 stills from the reel, side by side in one image */
  frames: string;
  video: string;
  poster: string;
  views: string;
}

export const HOW_IDEAS: HowIdea[] = NOTES.map((note, i) => ({
  ...note,
  frames: `/images/how-we-work/frames-0${i + 1}.webp`,
  video: SOCIAL_REELS[i].video,
  poster: SOCIAL_REELS[i].poster,
  views: SOCIAL_REELS[i].views,
}));

/** Day of the example month (1-28) -> which idea is posted that day. */
export const POST_DAYS: Record<number, number> = { 2: 1, 5: 0, 9: 2, 12: 3, 16: 4, 19: 5, 23: 6 };
export const SHOOT_DAY = 11;
export const NEXT_SHOOT_DAY = 17;
