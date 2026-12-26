import type {
  BlogPost,
  GalleryCategory,
  GalleryImage,
  SocialLink,
  Video,
} from '../types'
import {
  CONTACT_EMAIL,
  FACEBOOK_URL,
  GITHUB_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  PROFESSIONAL_PORTFOLIO_URL,
  THREADS_URL,
  YOUTUBE_CHANNELS,
  YOUTUBE_CHANNEL_URL,
} from './config'

/**
 * Real uploads from the two public YouTube channels. Each entry keeps the
 * authentic video ID, title and thumbnail so a click opens the actual video.
 * The admin can extend or re-order these rows in /admin → Videos.
 */
const globetrekkerVideos: Video[] = [
  {
    id: 'gta-frozen-2-elsa-anna',
    title: 'Frozen 2 | Elsa & Anna’s Magical Journey',
    description:
      'A family-friendly recap of Elsa and Anna’s journey beyond Arendelle, with the themes of courage, love and self-discovery.',
    thumbnail: 'https://i.ytimg.com/vi/_jJPFSAoj8s/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/shorts/_jJPFSAoj8s',
    views: '5 views',
    published: '28 Nov 2025',
    category: 'Film & animation',
    duration: '',
    channelId: 'UCH3rkqXvxidUfRNIB5HIDRQ',
  },
  {
    id: 'gta-frozen-2-clips',
    title: 'Frozen 2 – Movie short clips',
    description:
      'Short clips from Frozen 2, following Elsa’s search for the truth about her powers and Anna’s bravery.',
    thumbnail: 'https://i.ytimg.com/vi/8--ZoxsYC4Q/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=8--ZoxsYC4Q',
    views: '3 views',
    published: '28 Nov 2025',
    category: 'Film & animation',
    duration: '',
    channelId: 'UCH3rkqXvxidUfRNIB5HIDRQ',
  },
  {
    id: 'gta-nature-wonders',
    title: 'Nature’s Most Breathtaking Wonders',
    description:
      'A short cinematic collection of landscapes, coastlines and quiet natural scenes from the road.',
    thumbnail: 'https://i.ytimg.com/vi/Ep2EhdFfY8I/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/shorts/Ep2EhdFfY8I',
    views: '13 views',
    published: '27 Nov 2025',
    category: 'Nature',
    duration: '',
    channelId: 'UCH3rkqXvxidUfRNIB5HIDRQ',
  },
  {
    id: 'gta-sri-lanka-hidden-paradise',
    title: 'Sri Lanka: The Hidden Paradise of Asia',
    description:
      'Beaches, hill country, tea plantations and cultural landmarks in a short travel portrait of Sri Lanka.',
    thumbnail: 'https://i.ytimg.com/vi/1mCFQEPyNvc/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/shorts/1mCFQEPyNvc',
    views: '6 views',
    published: '27 Nov 2025',
    category: 'Travel',
    duration: '',
    channelId: 'UCH3rkqXvxidUfRNIB5HIDRQ',
  },
  {
    id: 'gta-philippines-wonders',
    title: 'Wonders of Planet Earth — Philippines',
    description:
      'A travel-documentary look at the Philippines: Palawan, Boracay, Cebu, Bohol and the landscapes between them.',
    thumbnail: 'https://i.ytimg.com/vi/oQCycCGVHhY/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=oQCycCGVHhY',
    views: '6 views',
    published: '26 Nov 2025',
    category: 'Travel',
    duration: '',
    channelId: 'UCH3rkqXvxidUfRNIB5HIDRQ',
  },
  {
    id: 'gta-explore-sri-lanka',
    title: 'Explore Sri Lanka: Nature, Culture and Wonders',
    description:
      'Sigiriya, Ella, Nuwara Eliya and the coast — a longer travel film through Sri Lanka’s landscapes and heritage.',
    thumbnail: 'https://i.ytimg.com/vi/UdrJiTPK5uc/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=UdrJiTPK5uc',
    views: '153 views',
    published: '28 Sep 2021',
    category: 'Travel',
    duration: '',
    channelId: 'UCH3rkqXvxidUfRNIB5HIDRQ',
  },
]

const dailyEnglishVideos: Video[] = [
  {
    id: 'deb-the-small-act',
    title: 'The Small Act',
    description:
      'A short storytime piece about a small act of kindness and the difference it makes.',
    thumbnail: 'https://i.ytimg.com/vi/ITt4rxHI8SM/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/shorts/ITt4rxHI8SM',
    views: '1 view',
    published: '7 Jan 2026',
    category: 'Storytime',
    duration: '',
    channelId: 'UCeXdVNKLUajXJ6XmTPaOTEw',
  },
  {
    id: 'deb-rich-dad-poor-dad-part-1',
    title: 'Poor Dad Rich Dad — Part 1',
    description:
      'The core lessons of Rich Dad Poor Dad in under a minute: assets, liabilities and how money can work for you.',
    thumbnail: 'https://i.ytimg.com/vi/-SaozlYvfkY/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=-SaozlYvfkY',
    views: '5 views',
    published: '28 Nov 2025',
    category: 'Book summary',
    duration: '',
    channelId: 'UCeXdVNKLUajXJ6XmTPaOTEw',
  },
  {
    id: 'deb-rich-dad-60-seconds',
    title: 'Rich Dad Lessons in 60 Seconds',
    description:
      'A fast summary of the mindset shifts behind financial education, assets and long-term wealth.',
    thumbnail: 'https://i.ytimg.com/vi/ZBJzq5FPiyY/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/shorts/ZBJzq5FPiyY',
    views: '174 views',
    published: '28 Nov 2025',
    category: 'Book summary',
    duration: '',
    channelId: 'UCeXdVNKLUajXJ6XmTPaOTEw',
  },
  {
    id: 'deb-struggling-every-month',
    title: 'If You’re Struggling Every Month… Watch This',
    description:
      'A short motivational note on the quiet pressure of middle-class life and the value of keeping going.',
    thumbnail: 'https://i.ytimg.com/vi/42o3kvbrbZY/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/shorts/42o3kvbrbZY',
    views: '243 views',
    published: '27 Nov 2025',
    category: 'Motivation',
    duration: '',
    channelId: 'UCeXdVNKLUajXJ6XmTPaOTEw',
  },
  {
    id: 'deb-middle-class-unstoppable',
    title: 'Middle-Class, But Unstoppable',
    description:
      'A reminder that consistent effort matters even when the results are not visible yet.',
    thumbnail: 'https://i.ytimg.com/vi/BFkM_wx0siE/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/shorts/BFkM_wx0siE',
    views: '266 views',
    published: '27 Nov 2025',
    category: 'Motivation',
    duration: '',
    channelId: 'UCeXdVNKLUajXJ6XmTPaOTEw',
  },
  {
    id: 'deb-english-30-days',
    title: 'Improve Your English in 30 Days',
    description:
      'A simple daily plan for building fluency: consistency, clarity, courage and daily action.',
    thumbnail: 'https://i.ytimg.com/vi/vIKgTz5cuH0/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=vIKgTz5cuH0',
    views: '2 views',
    published: '25 Nov 2025',
    category: 'English learning',
    duration: '',
    channelId: 'UCeXdVNKLUajXJ6XmTPaOTEw',
  },
]

/** Uploads keyed by the channel `id` in src/data/config.ts. */
export const youtubeChannelVideos: Record<string, Video[]> = {
  'globetrekker-adventures': globetrekkerVideos,
  'daily-english-books': dailyEnglishVideos,
}

/** Combined list used by the admin and the homepage preview. */
export const videos: Video[] = [...globetrekkerVideos, ...dailyEnglishVideos]

export const videoCategories = Array.from(
  new Set(YOUTUBE_CHANNELS.flatMap((channel) => channel.topics)),
)

export const galleryImages: GalleryImage[] = [
  {
    id: 'g-bms-habib',
    src: '/assets/gallery/bms-habib.jpg',
    alt: 'Hospital BMS control room and operator workstation',
    caption: 'Healthcare IBMS operations — Riyadh',
    category: 'Engineering & Buildings',
    location: 'Riyadh, Saudi Arabia',
    span: 'wide',
  },
  {
    id: 'g-dr-sulaiman-1',
    src: '/assets/gallery/site-03.jpg',
    alt: 'Hospital building services site in Riyadh',
    caption: 'BMS operation & technical support — hospital facility',
    category: 'Engineering & Buildings',
    location: 'Riyadh, Saudi Arabia',
  },
  {
    id: 'g-dr-sulaiman-2',
    src: '/assets/gallery/site-04.jpg',
    alt: 'Hospital plant and building systems',
    caption: 'Technical support walkthrough — hospital plant',
    category: 'Engineering & Buildings',
    location: 'Riyadh, Saudi Arabia',
    span: 'tall',
  },
  {
    id: 'g-engineering-work',
    src: '/assets/gallery/engineering-work.jpg',
    alt: 'MEP engineering work on site',
    caption: 'MEP engineering in the field',
    category: 'Engineering & Buildings',
  },
  {
    id: 'g-building-dept-1',
    src: '/assets/gallery/site-01.jpg',
    alt: 'Public building services documentation',
    caption: 'Public building services — site documentation',
    category: 'Engineering & Buildings',
    location: 'Batticaloa, Sri Lanka',
  },
  {
    id: 'g-building-dept-2',
    src: '/assets/gallery/site-02.jpg',
    alt: 'Building services installation review',
    caption: 'MEP installation review — public building',
    category: 'Engineering & Buildings',
    location: 'Batticaloa, Sri Lanka',
  },
  {
    id: 'g-solar-1',
    src: '/assets/gallery/site-09.jpg',
    alt: 'Solar photovoltaic installation',
    caption: 'Solar PV installation — site visit',
    category: 'Solar & Energy',
    location: 'Sri Lanka',
    span: 'wide',
  },
  {
    id: 'g-solar-2',
    src: '/assets/gallery/site-10.jpg',
    alt: 'Solar panel array on a building',
    caption: 'Solar array — installation stage',
    category: 'Solar & Energy',
    location: 'Sri Lanka',
  },
  {
    id: 'g-solar-3',
    src: '/assets/gallery/site-11.jpg',
    alt: 'Solar energy system detail',
    caption: 'Solar energy system detail',
    category: 'Solar & Energy',
  },
  {
    id: 'g-solar-4',
    src: '/assets/gallery/site-12.jpg',
    alt: 'Solar photovoltaic system inspection',
    caption: 'PV system inspection',
    category: 'Solar & Energy',
  },
  {
    id: 'g-solar-5',
    src: '/assets/gallery/site-13.jpg',
    alt: 'Rooftop solar installation',
    caption: 'Rooftop solar installation',
    category: 'Solar & Energy',
  },
  {
    id: 'g-projects-1',
    src: '/assets/gallery/site-05.jpg',
    alt: 'Electrical building services project site',
    caption: 'Electrical services — project site',
    category: 'Projects',
    location: 'Colombo, Sri Lanka',
  },
  {
    id: 'g-projects-2',
    src: '/assets/gallery/site-06.jpg',
    alt: 'Building services installation inspection',
    caption: 'Installation inspection',
    category: 'Projects',
  },
  {
    id: 'g-projects-3',
    src: '/assets/gallery/site-07.jpg',
    alt: 'Testing and commissioning activity',
    caption: 'Testing & commissioning support',
    category: 'Projects',
  },
  {
    id: 'g-projects-4',
    src: '/assets/gallery/site-08.jpg',
    alt: 'Project site walkthrough',
    caption: 'Project coordination walkthrough',
    category: 'Projects',
    span: 'tall',
  },
  {
    id: 'g-nature',
    src: '/assets/gallery/nature.jpg',
    alt: 'Mountain lake surrounded by forest',
    caption: 'Still water, high country',
    category: 'Nature & Landscapes',
  },
  {
    id: 'g-mountains',
    src: '/assets/gallery/mountains.jpg',
    alt: 'Snow-covered mountain range',
    caption: 'Above the tree line',
    category: 'Nature & Landscapes',
  },
  {
    id: 'g-travel',
    src: '/assets/gallery/travel.jpg',
    alt: 'Travel landscape with a lake and mountains',
    caption: 'On the road — landscape study',
    category: 'Travel & Architecture',
  },
  {
    id: 'g-portrait',
    src: '/assets/profile/sureshkumar-portrait.jpg',
    alt: 'Portrait of Eng. Sureshkumar',
    caption: 'Portrait',
    category: 'Personal',
  },
]

export const galleryCategories = [
  'All',
  'Engineering & Buildings',
  'Solar & Energy',
  'Projects',
  'Nature & Landscapes',
  'Travel & Architecture',
  'Personal',
] as const

/**
 * Images are owned by exactly one side of the portfolio. Engineering, solar
 * and project photography belongs to the professional portfolio; nature,
 * travel and personal photography belongs to the Social space.
 */
const professionalGalleryCategorySet = new Set<GalleryCategory>([
  'Engineering & Buildings',
  'Solar & Energy',
  'Projects',
])

export function isProfessionalGalleryCategory(category: GalleryCategory) {
  return professionalGalleryCategorySet.has(category)
}

export function isSocialGalleryCategory(category: GalleryCategory) {
  return !professionalGalleryCategorySet.has(category)
}

export const professionalGalleryImages = galleryImages.filter((image) =>
  isProfessionalGalleryCategory(image.category),
)

export const socialGalleryImages = galleryImages.filter((image) =>
  isSocialGalleryCategory(image.category),
)

export const blogPosts: BlogPost[] = [
  {
    slug: 'bms-alarm-triage-routine',
    title: 'A Practical BMS Alarm-Triage Routine for 24/7 Facilities',
    excerpt:
      'Alarm floods hide the failures that matter. A simple, operator-friendly routine for separating noise from genuine plant risk.',
    date: '2026-10-18',
    displayDate: '18 October 2026',
    category: 'BMS Operations',
    cover: '/assets/blog/field-notes.jpg',
    readingTime: '4 min read',
    tags: ['BMS', 'Alarm Management', 'Facility Operations'],
    content: [
      {
        paragraphs: [
          'In a live facility, the BMS is less of a dashboard and more of a conversation. Every unacknowledged alarm is the building asking for attention. The problem is that on a busy day, hundreds of requests arrive at once — and the urgent one is rarely the loudest.',
          'The routine below is the one I use to keep that conversation manageable. It is deliberately simple: it has to work at 3 a.m., on a shift handover, with a contractor waiting on the phone.',
        ],
      },
      {
        heading: 'Start with consequence, not count',
        paragraphs: [
          'Before touching a filter or sorting by timestamp, classify the alarm by consequence. I use four buckets: life-safety impact, clinical or business continuity, occupant comfort, and housekeeping.',
          'A chilled-water differential-pressure alarm in a hospital is not the same event as a dirty filter alarm in an office. Sorting by consequence first prevents the loudest low-priority point from consuming the shift.',
        ],
        bullets: [
          'Life-safety: fire alarm interface, smoke control, essential power — immediate escalation.',
          'Continuity: chillers, primary pumps, UPS, medical gas interfaces — verify redundancy now.',
          'Comfort: AHU temperature, VAV damper, room humidity — batch and trend.',
          'Housekeeping: filter differential pressure, communication timeouts, sensor drift — schedule.',
        ],
      },
      {
        heading: 'Verify the point before believing the alarm',
        paragraphs: [
          'A large share of nuisance alarms are data problems, not plant problems. Before dispatching a technician, compare the alarmed value with a second source: a local gauge, a neighbouring sensor, or the trend history.',
          'A supply-air temperature that jumps from 14 °C to 40 °C and back within one sample is usually a sensor or network issue. A slow drift over three days is usually a real plant condition. The trend shape tells you which.',
        ],
        note:
          'Practical rule: an alarm with no supporting trend is a hypothesis, not a work order.',
      },
      {
        heading: 'Close the loop in the log',
        paragraphs: [
          'Every triage decision should leave a trace: what was observed, what was checked, what was changed, and who owns the follow-up. Without that record, the same alarm returns next week with no history and the team repeats the same investigation.',
          'Over time, this log becomes the most useful optimisation dataset in the building. It shows which points generate noise, which assets are genuinely unreliable, and where a setpoint or a sensor needs attention — long before an energy report does.',
        ],
      },
    ],
  },
  {
    slug: 'chiller-sequencing-small-setpoints',
    title: 'Chiller Sequencing: Small Setpoint Decisions, Large Energy Impact',
    excerpt:
      'Sequencing is often left at commissioning defaults. A closer look at staging thresholds, minimum load and the data needed to tune them safely.',
    date: '2026-09-06',
    displayDate: '6 September 2026',
    category: 'HVAC',
    cover: '/assets/blog/chiller-sequencing.jpg',
    readingTime: '5 min read',
    tags: ['HVAC', 'Chillers', 'Energy Efficiency'],
    content: [
      {
        paragraphs: [
          'Chilled-water plants are usually designed well. They are less often operated as designed. Sequencing logic commissioned during a mild week can remain untouched for years, even as occupancy, clinical load and tenant fit-outs change the load profile underneath it.',
          'The result is not a dramatic failure. It is a plant that runs one chiller too long, loads machines below their efficient range, and pays for it every hour of the cooling season.',
        ],
      },
      {
        heading: 'Know the constraints before changing a threshold',
        paragraphs: [
          'Sequencing is a constrained optimisation problem, not a slider. Before moving a staging threshold, confirm the minimum-load limit of each machine, the required standby arrangement, the pump and valve configuration, and the acceptable supply-water temperature band.',
          'In a healthcare facility, redundancy is not optional. A sequence that saves energy by leaving no standby capacity is not an optimisation — it is a risk transfer.',
        ],
        bullets: [
          'Minimum load per chiller and stable part-load range.',
          'N+1 or 2N redundancy requirement at design conditions.',
          'Primary/secondary pump arrangement and minimum flow.',
          'Chiller ramp rate versus load change rate.',
          'BMS sensor accuracy and trend sampling interval.',
        ],
      },
      {
        heading: 'Use the trend data you already have',
        paragraphs: [
          'You rarely need a new meter to start. Export a representative week of chilled-water supply and return temperatures, chiller load, power where available, and outside-air conditions. Plot load against the number of running machines.',
          'Look for the two signatures of poor staging: a machine running below its efficient minimum load, and frequent short cycling around a threshold. Both point to a threshold or deadband that no longer matches the building.',
        ],
      },
      {
        heading: 'Change one thing, then watch it',
        paragraphs: [
          'Tune in small steps and give each change enough time to produce a comparable dataset. A week is usually the minimum; a full weather cycle is better. Compare energy, comfort complaints and equipment run hours together — a saving that increases complaints is not a saving.',
          'Document the original value, the new value and the reason. The next engineer deserves to know why the threshold changed, and future you will not remember.',
        ],
        note:
          'Optimisation is a controlled experiment on a live system. Instrument it, bound it, and write it down.',
      },
    ],
  },
  {
    slug: 'from-field-notes-to-research',
    title: 'From Field Notes to Research: Building a Data Habit',
    excerpt:
      'Every building produces evidence. The difference between an anecdote and research is whether you capture it consistently.',
    date: '2026-07-22',
    displayDate: '22 July 2026',
    category: 'Engineering Practice',
    cover: '/assets/blog/mep-coordination.jpg',
    readingTime: '3 min read',
    tags: ['Research', 'Documentation', 'Engineering Practice'],
    content: [
      {
        paragraphs: [
          'Most of what I know about building systems came from the field: a pump that behaved differently after a valve change, a VAV box that oscillated only in the afternoon, a chiller that short-cycled on mild days. Each observation was useful in the moment. Most of them would have been forgotten by the next month.',
          'Research does not begin with a journal template. It begins with a decision to write things down in a form your future self can compare.',
        ],
      },
      {
        heading: 'Capture context, not just values',
        paragraphs: [
          'A reading without context is not data. Record the time, the operating mode, the outdoor condition, what changed recently, and what you expected to see. Six months later, the context is what makes the number interpretable.',
        ],
        bullets: [
          'Timestamp and sampling interval.',
          'Equipment state and operating mode.',
          'Recent changes, maintenance or setpoint edits.',
          'Expected versus observed behaviour.',
        ],
      },
      {
        heading: 'Keep a question log',
        paragraphs: [
          'I keep a running list of questions that the building raises: why does this sequence behave differently at part load, what happens to the alarm rate after a sensor is replaced, which points are actually used by the operators?',
          'Not every question becomes a paper. But the log turns scattered curiosity into a research direction, and it keeps the work grounded in a real system rather than a simulated one.',
        ],
      },
      {
        heading: 'Share the intermediate version',
        paragraphs: [
          'The habit I am trying to build is to publish working notes earlier — labelled honestly as drafts. Feedback from operators and designers arrives faster than peer review, and it often changes the question for the better.',
          'That is part of why this site has a research library with draft entries. It is a record of work in progress, not a claim of completed scholarship.',
        ],
      },
    ],
  },
]

export const interests = [
  {
    title: 'Nature',
    description:
      'Mountains, forests and open water — the places where complex systems feel simple again.',
    icon: 'mountain',
  },
  {
    title: 'Photography',
    description:
      'Documenting buildings, plant rooms and landscapes. Composition is a form of attention.',
    icon: 'camera',
  },
  {
    title: 'Travel',
    description:
      'Different cities teach different lessons about infrastructure, climate and the way people live.',
    icon: 'plane',
  },
  {
    title: 'Technology',
    description:
      'IoT, controls and the quiet software layer that increasingly runs the built environment.',
    icon: 'cpu',
  },
  {
    title: 'Personal learning',
    description:
      'A B.Tech in progress, certifications on the side, and a growing shelf of technical references.',
    icon: 'book',
  },
  {
    title: 'Innovation',
    description:
      'Turning operational observations into small, testable improvements that a real team can adopt.',
    icon: 'lightbulb',
  },
]

export const socialLinks: SocialLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: LINKEDIN_URL,
    icon: 'linkedin',
    handle: 'sureshkumar-k',
    setupHint: 'Add LINKEDIN_URL in src/data/config.ts to activate this profile.',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: GITHUB_URL,
    icon: 'github',
    handle: 'Suresh199920',
    setupHint: 'Add GITHUB_URL in src/data/config.ts to activate this profile.',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: YOUTUBE_CHANNEL_URL,
    icon: 'youtube',
    handle: 'GlobeTrekkerAdventures',
    setupHint: 'Add YOUTUBE_CHANNEL_URL in src/data/config.ts to activate the channel.',
  },
  {
    id: 'email',
    label: 'Email',
    href: `mailto:${CONTACT_EMAIL}`,
    icon: 'mail',
    handle: CONTACT_EMAIL,
  },
  {
    id: 'portfolio',
    label: 'Professional portfolio',
    href: PROFESSIONAL_PORTFOLIO_URL,
    icon: 'globe',
    handle: 'Existing professional site',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: INSTAGRAM_URL,
    icon: 'instagram',
    handle: '@suresh_1999_official',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: FACEBOOK_URL,
    icon: 'facebook',
    handle: 'Suresh Suresh',
  },
  {
    id: 'threads',
    label: 'Threads',
    href: THREADS_URL,
    icon: 'threads',
    handle: '@suresh_1999_official',
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    href: null,
    icon: 'x',
    handle: '',
    setupHint: 'Add VITE_X_URL in .env or set in /admin → Social links.',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    href: null,
    icon: 'tiktok',
    handle: '',
    setupHint: 'Add VITE_TIKTOK_URL in .env or set in /admin → Social links.',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    href: null,
    icon: 'telegram',
    handle: '',
    setupHint: 'Add VITE_TELEGRAM_URL in .env or set in /admin → Social links.',
  },
]
