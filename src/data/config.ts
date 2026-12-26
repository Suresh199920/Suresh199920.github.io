/**
 * CENTRAL SITE CONFIGURATION
 * ---------------------------------------------------------------
 * Update this file (or the matching VITE_ environment variables in
 * `.env`) to connect the site to your real profiles and assets.
 *
 * Nothing here is fetched at runtime; every value is compiled in.
 * Never place private API keys or the Supabase service-role key in
 * this file — only public, publishable values belong in a frontend.
 */

/** The existing professional portfolio (GitHub Pages). */
const DEFAULT_PROFESSIONAL_PORTFOLIO_URL =
  'https://suresh199920.github.io/portfolio-site/'

/**
 * Set VITE_PROFESSIONAL_PORTFOLIO_URL in `.env` to override this.
 * Leave the placeholder `REPLACE_WITH_EXISTING_PORTFOLIO_URL` only
 * while you are still deciding on the URL — the UI will then show a
 * clear setup message instead of opening a broken link.
 */
export const PROFESSIONAL_PORTFOLIO_URL =
  import.meta.env.VITE_PROFESSIONAL_PORTFOLIO_URL?.trim() ||
  DEFAULT_PROFESSIONAL_PORTFOLIO_URL

/** CV — the PDF lives in public/assets/documents/. */
export const CV_URL: string | null = '/assets/documents/sureshkumar-cv.pdf'
export const CV_FILE_LABEL = 'PDF · 195 KB'

/** Imagery — replace the files in public/assets/ or point these elsewhere. */
export const PROFILE_IMAGE = '/assets/profile/sureshkumar-portrait.jpg'
export const HERO_IMAGE = '/assets/hero/riyadh-skyline.jpg'

/** External profiles. Set to null when a profile does not exist. */
export const LINKEDIN_URL: string | null =
  'https://www.linkedin.com/in/sureshkumar-k-86106a345/'
export const GITHUB_URL: string | null = 'https://github.com/Suresh199920'

/**
 * Additional social profiles. Instagram, Facebook and Threads default to
 * Suresh's verified public profiles; the matching VITE_*_URL environment
 * variables (or /admin → Social links) can override them. The remaining
 * profiles stay null until real URLs exist — never guess a handle here.
 */
export const INSTAGRAM_URL: string | null =
  import.meta.env.VITE_INSTAGRAM_URL?.trim() ||
  'https://www.instagram.com/suresh_1999_official/'
export const FACEBOOK_URL: string | null =
  import.meta.env.VITE_FACEBOOK_URL?.trim() || 'https://facebook.com/sp.sures.3'
export const THREADS_URL: string | null =
  import.meta.env.VITE_THREADS_URL?.trim() ||
  'https://www.threads.com/@suresh_1999_official'
export const X_URL: string | null = import.meta.env.VITE_X_URL?.trim() || null
export const TIKTOK_URL: string | null = import.meta.env.VITE_TIKTOK_URL?.trim() || null
export const TELEGRAM_URL: string | null =
  import.meta.env.VITE_TELEGRAM_URL?.trim() || null

/**
 * The two public YouTube channels shown on the Social page. Each channel keeps
 * its real handle, URL and channel ID so the site can link to the authentic
 * profile instead of inventing one. Latest uploads live in src/data/social.ts.
 */
export interface YouTubeChannelConfig {
  id: string
  name: string
  handle: string
  url: string
  channelId: string
  description: string
  topics: string[]
  /** Real channel avatar and banner, downloaded from the channel page. */
  avatar: string
  banner: string
  glow: 'cyan' | 'magenta' | 'violet' | 'none'
}

export const YOUTUBE_CHANNELS: YouTubeChannelConfig[] = [
  {
    id: 'globetrekker-adventures',
    name: 'GlobeTrekkerAdventures',
    handle: '@actworld6331',
    url: 'https://youtube.com/@actworld6331',
    channelId: 'UCH3rkqXvxidUfRNIB5HIDRQ',
    description:
      'Travel films, nature shorts and cinematic moments from Sri Lanka, the Philippines and beyond — the visual side of the journeys behind the engineering work.',
    topics: ['Travel films', 'Nature', 'Cinematic shorts', 'Sri Lanka', 'Philippines'],
    avatar: '/assets/youtube/globetrekker-avatar.jpg',
    banner: '/assets/youtube/globetrekker-banner.jpg',
    glow: 'cyan',
  },
  {
    id: 'daily-english-books',
    name: 'Daily English & Books',
    handle: '@dailyenglishbooks',
    url: 'https://youtube.com/@dailyenglishbooks',
    channelId: 'UCeXdVNKLUajXJ6XmTPaOTEw',
    description:
      'Practical English lessons, book summaries and short daily motivation — notes on language, reading and the habits that keep learning moving.',
    topics: ['English learning', 'Book summaries', 'Motivation', 'Storytime', 'Reading'],
    avatar: '/assets/youtube/dailyenglish-avatar.jpg',
    banner: '/assets/youtube/dailyenglish-banner.jpg',
    glow: 'magenta',
  },
]

/** Backwards-compatible single-channel values used by the homepage card. */
export const YOUTUBE_CHANNEL_URL: string | null = YOUTUBE_CHANNELS[0].url
export const YOUTUBE_CHANNEL_NAME = YOUTUBE_CHANNELS[0].name
export const YOUTUBE_CHANNEL_HANDLE = YOUTUBE_CHANNELS[0].handle
export const YOUTUBE_CHANNEL_DESCRIPTION = YOUTUBE_CHANNELS.map(
  (channel) => `${channel.name} — ${channel.description}`,
).join(' ')

/** Contact. These are the engineer's real public contact details. */
export const CONTACT_EMAIL = 'k.sureshkumar199920@gmail.com'
export const CONTACT_LOCATION = 'Riyadh, Saudi Arabia'
export const CONTACT_MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Riyadh%2C+Saudi+Arabia'
export const CONTACT_TIMEZONE = 'Arabia Standard Time (GMT+3)'

/** Site metadata. */
export const SITE_URL = 'https://suresh199920.github.io'
export const SITE_NAME = 'Eng. Sureshkumar'
export const SITE_TITLE = 'Eng. Sureshkumar — Building Services Specialist'
export const SITE_DESCRIPTION =
  'BMS & ELV Engineer working with Johnson Controls Metasys/FX across HVAC, lighting, fire alarm, access control and energy systems — plus MEP engineering and research.'
export const SITE_YEAR = 2026

export const SETUP_HINTS = {
  professional:
    'The professional portfolio URL is not configured. Set VITE_PROFESSIONAL_PORTFOLIO_URL in .env (or PROFESSIONAL_PORTFOLIO_URL in src/data/config.ts).',
  cv: 'The CV download is not configured. Add your PDF to public/assets/documents/ and set CV_URL in src/data/config.ts.',
  youtubeChannel:
    'The YouTube channel link is not configured. Add it as YOUTUBE_CHANNEL_URL in src/data/config.ts.',
  youtubeVideo:
    'This video link is not configured. Add the real YouTube URL in src/data/social.ts.',
  linkedin:
    'The LinkedIn profile is not configured. Add it as LINKEDIN_URL in src/data/config.ts.',
  github:
    'The GitHub profile is not configured. Add it as GITHUB_URL in src/data/config.ts.',
  document:
    'This document has not been uploaded yet. Add the file under public/assets/documents/ and link it in src/data/academic.ts.',
  contact:
    'Submitting opens your email app with the message ready to send. Add email delivery credentials to send directly from the form.',
} as const
