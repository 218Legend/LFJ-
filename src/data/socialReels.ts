/**
 * Real client reels for the Social Media page phone carousel.
 * Each entry fills one card (in order). Cards without a reel keep the
 * placeholder look. Files live in public/videos/reels/.
 * Regenerate with: node scripts/add-reels.mjs <folder-with-videos> "<Client name>"
 */
export interface SocialReel {
  video: string;
  poster: string;
  /** Client name shown on the card when it's outside the phone */
  client: string;
  /** View count, e.g. "10.9K" */
  views: string;
}

export const SOCIAL_REELS: SocialReel[] = [
  {
    "video": "/videos/reels/reel-01.mp4",
    "poster": "/videos/reels/reel-01.webp",
    "client": "Wilson's Barbershop",
    "views": "10.9K"
  },
  {
    "video": "/videos/reels/reel-02.mp4",
    "poster": "/videos/reels/reel-02.webp",
    "client": "Wilson's Barbershop",
    "views": "5.3K"
  },
  {
    "video": "/videos/reels/reel-03.mp4",
    "poster": "/videos/reels/reel-03.webp",
    "client": "Wilson's Barbershop",
    "views": "3.4K"
  },
  {
    "video": "/videos/reels/reel-04.mp4",
    "poster": "/videos/reels/reel-04.webp",
    "client": "Wilson's Barbershop",
    "views": "3.4K"
  },
  {
    "video": "/videos/reels/reel-05.mp4",
    "poster": "/videos/reels/reel-05.webp",
    "client": "Wilson's Barbershop",
    "views": "2.9K"
  },
  {
    "video": "/videos/reels/reel-06.mp4",
    "poster": "/videos/reels/reel-06.webp",
    "client": "Wilson's Barbershop",
    "views": "2.9K"
  },
  {
    "video": "/videos/reels/reel-07.mp4",
    "poster": "/videos/reels/reel-07.webp",
    "client": "Wilson's Barbershop",
    "views": "2.9K"
  }
];
