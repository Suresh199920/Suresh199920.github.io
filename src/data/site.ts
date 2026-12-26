import type {
  PreviewSection,
  SiteSettings,
  SocialProfileLink,
} from '../types'
import {
  FACEBOOK_URL,
  GITHUB_URL,
  HERO_IMAGE,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  PROFILE_IMAGE,
  PROFESSIONAL_PORTFOLIO_URL,
  SITE_DESCRIPTION,
  TELEGRAM_URL,
  THREADS_URL,
  TIKTOK_URL,
  X_URL,
  YOUTUBE_CHANNEL_URL,
} from './config'

/**
 * Preview sections.
 *
 * Each of the three cards on the homepage opens a dedicated page
 * (`/professional`, `/academic`, `/social`). The professional page keeps the
 * compact browser-frame preview of the external portfolio; Academic and Social
 * render their full content directly. Every URL, title, introduction, highlight
 * and image is editable from /admin → Site content.
 */
export const previewSections: PreviewSection[] = [
  {
    id: 'professional',
    name: 'Professional',
    subtitle: 'Career and engineering portfolio',
    pageTitle: 'Professional Portfolio',
    pageSubtitle: 'Career and Engineering Portfolio',
    url: PROFESSIONAL_PORTFOLIO_URL,
    introduction:
      'I am an engineering professional focused on Mechanical Engineering, Building Services, MEP, HVAC and Building Management Systems. My professional journey involves building operations, engineering coordination, technical support, building automation and sustainable engineering solutions. I am passionate about improving building performance, operational efficiency and intelligent engineering systems.',
    highlights: [
      {
        title: 'Professional Experience',
        description:
          'BMS & ELV Engineer in Riyadh working with Johnson Controls Metasys/FX, with earlier BMS operations and MEP project experience in Saudi Arabia and Sri Lanka.',
      },
      {
        title: 'Engineering Skills',
        description:
          'Mechanical, building services and MEP coordination across disciplines and project stages.',
      },
      {
        title: 'MEP & HVAC Systems',
        description:
          'HVAC plants, LV electrical distribution, plumbing, fire protection and the controls that connect them.',
      },
      {
        title: 'BMS & Building Automation',
        description:
          'Johnson Controls Metasys/FX configuration, alarm and trend management, integrations with HVAC, lighting, fire alarm, access control and energy metering, plus energy optimisation and reporting.',
      },
      {
        title: 'Projects & Achievements',
        description:
          'Selected healthcare, high-rise and public-building work documented in the full portfolio.',
      },
      {
        title: 'Certifications',
        description:
          'Training and professional development records listed alongside the career history.',
      },
    ],
    links: [
      { label: 'Open professional portfolio', url: PROFESSIONAL_PORTFOLIO_URL },
      { label: 'LinkedIn profile', url: LINKEDIN_URL },
    ],
    image: '/assets/backgrounds/professional.jpg',
    visible: true,
    sortOrder: 0,
  },
  {
    id: 'academic',
    name: 'Academic',
    subtitle: 'Education and research',
    pageTitle: 'Academic Portfolio',
    pageSubtitle: 'Education and Research',
    url: '/academic',
    introduction:
      'My academic journey reflects my commitment to continuous learning, engineering knowledge and research development. My interests include Mechanical Engineering, Building Services Engineering, smart HVAC technologies, building automation, energy efficiency and sustainable engineering solutions.',
    highlights: [
      {
        title: 'Education & Qualifications',
        description:
          'B.Tech (Hons) in Mechanical Engineering, with an HND in Building Services Engineering Technology.',
      },
      {
        title: 'Thesis & Research',
        description:
          'Structured research on smart HVAC, plant behaviour and operational data — drafts labelled honestly.',
      },
      {
        title: 'Smart HVAC & IoT-BMS',
        description:
          'Connected controls, energy efficiency and the behaviour of building systems at part load.',
      },
      {
        title: 'Publications',
        description:
          'Manuscripts and papers listed with their real status, never presented as published early.',
      },
      {
        title: 'Academic Achievements',
        description:
          'The academic record, certificates and transcripts collected in the document library.',
      },
      {
        title: 'Professional Development',
        description:
          'Continued learning across mechanical engineering, building services and controls.',
      },
    ],
    links: [
      { label: 'Open academic portfolio', url: '/academic' },
      { label: 'Research library', url: '/academic#research' },
    ],
    image: '/assets/academic/graduation.jpg',
    visible: true,
    sortOrder: 1,
  },
  {
    id: 'social',
    name: 'Social',
    subtitle: 'Personal and media',
    pageTitle: 'Social & Personal Space',
    pageSubtitle: 'Creativity, Photography and Personal Interests',
    url: '/social',
    introduction:
      'Beyond my engineering career, I enjoy exploring creativity, technology, nature, photography and new experiences. This space brings together my digital activities, video content, photography, personal interests and experiences.',
    highlights: [
      {
        title: 'YouTube Channels',
        description:
          'GlobeTrekkerAdventures for travel and nature films, and Daily English & Books for English lessons, book summaries and motivation.',
      },
      {
        title: 'Photography & Gallery',
        description:
          'Nature, travel, architecture and personal photography — kept separate from the professional record.',
      },
      {
        title: 'Nature & Travel',
        description:
          'Mountains, open water and the architecture of different cities.',
      },
      {
        title: 'Personal Blog',
        description:
          'Field notes on alarm triage, chiller sequencing and engineering practice.',
      },
      {
        title: 'Technology & Innovation',
        description:
          'An ongoing interest in smart buildings, connected systems and useful automation.',
      },
      {
        title: 'Personal Interests',
        description:
          'The non-engineering side: creativity, photography and exploring new places.',
      },
    ],
    links: [
      { label: 'Open social space', url: '/social' },
      { label: 'Photography gallery', url: '/social/gallery' },
    ],
    image: '/assets/backgrounds/social.jpg',
    visible: true,
    sortOrder: 2,
  },
]

export const siteSettings: SiteSettings = {
  siteTitle: 'Eng. Sureshkumar',
  heroHeading: 'Sureshkumar',
  heroDescription: SITE_DESCRIPTION,
  footerNote:
    'Building smarter, sustainable and connected spaces through mechanical engineering, building services and a research-led approach to operations.',
  profileImage: PROFILE_IMAGE,
  heroImage: HERO_IMAGE,
}

export const socialProfileLinks: SocialProfileLink[] = [
  {
    id: 'youtube',
    platform: 'youtube',
    label: 'YouTube',
    url: YOUTUBE_CHANNEL_URL,
    enabled: true,
    handle: '@actworld6331',
    sortOrder: 0,
  },
  {
    id: 'linkedin',
    platform: 'linkedin',
    label: 'LinkedIn',
    url: LINKEDIN_URL,
    enabled: true,
    handle: 'sureshkumar-k',
    sortOrder: 1,
  },
  {
    id: 'github',
    platform: 'github',
    label: 'GitHub',
    url: GITHUB_URL,
    enabled: true,
    handle: 'Suresh199920',
    sortOrder: 2,
  },
  {
    id: 'instagram',
    platform: 'instagram',
    label: 'Instagram',
    url: INSTAGRAM_URL,
    enabled: true,
    handle: '@suresh_1999_official',
    sortOrder: 3,
  },
  {
    id: 'facebook',
    platform: 'facebook',
    label: 'Facebook',
    url: FACEBOOK_URL,
    enabled: true,
    handle: 'Suresh Suresh',
    sortOrder: 4,
  },
  {
    id: 'threads',
    platform: 'threads',
    label: 'Threads',
    url: THREADS_URL,
    enabled: true,
    handle: '@suresh_1999_official',
    sortOrder: 5,
  },
  {
    id: 'x',
    platform: 'x',
    label: 'X (Twitter)',
    url: X_URL,
    enabled: false,
    handle: '',
    sortOrder: 6,
  },
  {
    id: 'tiktok',
    platform: 'tiktok',
    label: 'TikTok',
    url: TIKTOK_URL,
    enabled: false,
    handle: '',
    sortOrder: 7,
  },
  {
    id: 'telegram',
    platform: 'telegram',
    label: 'Telegram',
    url: TELEGRAM_URL,
    enabled: false,
    handle: '',
    sortOrder: 8,
  },
]
