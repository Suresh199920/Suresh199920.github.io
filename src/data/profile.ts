import type { Profile } from '../types'
import {
  CONTACT_EMAIL,
  CONTACT_LOCATION,
  CONTACT_PHONE,
  HERO_IMAGE,
  PROFILE_IMAGE,
} from './config'

export const profile: Profile = {
  name: 'Eng. Sureshkumar',
  firstName: 'Sureshkumar',
  honorific: 'Eng.',
  title: 'Building Services Specialist',
  tagline: 'MEP Engineer | BMS Specialist | Research Enthusiast',
  roleLine: 'MEP Engineer · BMS Specialist · Research Enthusiast',
  shortBio:
    'Building smarter, sustainable and connected spaces through Mechanical Engineering, Building Services and Innovation.',
  bio: [
    'I am an MEP and mechanical engineer with 4+ years of experience across high-rise and building services projects in Saudi Arabia and Sri Lanka. My work sits where mechanical systems, controls and daily operations meet — HVAC plants, LV electrical distribution, plumbing, fire protection and the BMS/IBMS layer that ties them together.',
    'Currently I provide BMS operation and technical support at Dr. Sulaiman Al Habib Medical Group in Riyadh, one of Saudi Arabia’s largest private hospital groups. The facility runs 24/7, and my focus is keeping critical systems above 99.5% availability through trend analysis, chiller and VFD optimisation, alarm management and disciplined coordination with contractors and multidisciplinary teams.',
    'Previously I worked as BMS & ELV Engineer at Awtad, supporting building management systems and extra-low-voltage infrastructure for commercial and residential projects.',
    'Alongside operations, I am pursuing a B.Tech (Hons) in Mechanical Engineering and building a research practice around smart HVAC, IoT-enabled building management and energy efficiency. I write about the practical side of building automation — not just how systems are designed, but how they actually behave once a building is occupied.',
  ],
  location: CONTACT_LOCATION,
  email: CONTACT_EMAIL,
  phone: CONTACT_PHONE,
  profileImage: PROFILE_IMAGE,
  heroImage: HERO_IMAGE,
  availability:
    'Open to MEP and building services opportunities across the GCC',
  yearsExperience: '4+',
  stats: [
    { value: '4+', label: 'Years in MEP & building services' },
    { value: '99.5%+', label: 'Critical system availability' },
    { value: '24/7', label: 'Live hospital facility' },
    { value: '8+', label: 'Professional certifications' },
  ],
  expertise: [
    'HVAC Systems',
    'BMS / IBMS',
    'BACnet · Modbus · KNX',
    'Chillers & Chilled Water',
    'VAV / AHU / FCU',
    'BMS Energy Optimisation',
    'LV Electrical Systems',
    'Fire Protection',
    'Testing & Commissioning',
    'MEP Coordination',
    'SCADA',
    'Technical Documentation',
  ],
  languages: [
    { name: 'Tamil', level: 'Native' },
    { name: 'English', level: 'Professional working proficiency' },
    { name: 'Hindi', level: 'Conversational' },
    { name: 'Arabic', level: 'Basic' },
    { name: 'Sinhala', level: 'Conversational' },
  ],
  memberships: [
    'Engineering Council, Sri Lanka (ECSL) — Member (Eng. Tech)',
    'ASHRAE — Student / Associate Member',
    'KNX Association — Community Member',
    'Skill Passport — TVEC, Sri Lanka',
  ],
  principles: [
    {
      title: 'Systems thinking',
      description:
        'A chiller, a valve and a controller are one system. I diagnose across disciplines instead of in silos.',
      icon: 'network',
    },
    {
      title: 'Energy discipline',
      description:
        'Optimisation starts with measurement: trends, setpoints and sequencing before capital spending.',
      icon: 'gauge',
    },
    {
      title: 'Operational clarity',
      description:
        'Clear documentation, alarm priorities and handover records keep buildings running long after commissioning.',
      icon: 'clipboard',
    },
  ],
}
