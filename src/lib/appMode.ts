import { navigation } from '../data/navigation'

/**
 * LAUNCH MODES
 * ---------------------------------------------------------------
 * The portfolio can be launched as the full combined site, or with the
 * Social section as its entry point on a separate port. It is the same
 * codebase, the same components and the same combined navigation — the
 * mode only decides which page renders at `/`.
 *
 *   npm run dev            -> http://localhost:5180/        (Home)
 *   npm run dev:social     -> http://localhost:5181/        (Social)
 *
 * The mode comes from Vite's `--mode` flag, so no extra env file or
 * secret is needed and a normal production build is unaffected.
 */
export const SOCIAL_ONLY = import.meta.env.MODE === 'social'

/**
 * In social mode the Social entry becomes the root page, so it replaces the
 * Home item rather than appearing twice. Every other combined-site route is
 * kept as it is — nothing is pulled out of the main website.
 */
export const navigationItems = SOCIAL_ONLY
  ? navigation
      .filter((item) => item.to !== '/')
      .map((item) => (item.to === '/social' ? { ...item, to: '/' } : item))
  : navigation
