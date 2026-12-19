import type { Publication, ResearchPaper } from '../types'

/**
 * Research library.
 *
 * The first entry is the research theme supplied for this portfolio.
 * The other two are clearly-labelled draft/early-stage topics kept as
 * editable placeholders — no venue, findings or publication status has
 * been invented as a completed result. Replace the text as the work
 * develops and attach a PDF when available.
 */
export const researchPapers: ResearchPaper[] = [
  {
    slug: 'smart-hvac-iot-bms-energy-efficiency',
    title: 'Smart HVAC with IoT-BMS for Energy Efficiency',
    shortDescription:
      'Research on intelligent building management systems, HVAC optimisation, smart monitoring and energy efficiency.',
    abstract:
      'This research examines how an IoT-enabled building management system can improve HVAC energy performance in occupied commercial and healthcare buildings. The study focuses on the practical layer between field devices, controllers and supervisory analytics: how sensor data is collected, normalised and translated into operating decisions such as chiller sequencing, setpoint adjustment and fault detection. The intended outcome is a repeatable optimisation framework that facility teams can apply without replacing existing plant.',
    objectives: [
      'Map the data path from HVAC field devices through BMS controllers to an IoT analytics layer.',
      'Identify which measured variables give the earliest reliable signal of HVAC performance drift.',
      'Evaluate sequencing and setpoint strategies for chilled-water plant in a hot climate.',
      'Propose a practical energy-efficiency workflow that facility teams can maintain after handover.',
    ],
    methodology: [
      'Literature review of BMS, IoT and HVAC optimisation practice.',
      'Baseline energy and trend-log analysis from an operating chilled-water plant.',
      'Definition of key performance indicators for plant efficiency and space conditions.',
      'Scenario comparison of sequencing, scheduling and setpoint strategies.',
      'Structured review of results against indoor comfort and operational constraints.',
    ],
    findings: [
      'Preliminary observations only — data collection and analysis are ongoing.',
      'Trend data quality, sensor placement and point naming consistently determine whether analytics can be trusted.',
      'The most actionable savings signals appear at the plant and air-side interface rather than in isolated device alarms.',
      'Operator workflow and alarm priority matter as much as the optimisation algorithm itself.',
    ],
    keywords: [
      'Smart HVAC',
      'IoT',
      'BMS',
      'Energy Efficiency',
      'Chiller Optimisation',
      'Building Automation',
    ],
    date: '2026-11',
    displayDate: 'November 2026',
    status: 'In preparation',
    cover: '/assets/research/hvac-iot.jpg',
    area: 'HVAC · BMS · Energy',
    pdfUrl: null,
    externalUrl: null,
    featured: true,
  },
  {
    slug: 'chiller-plant-sequencing-hot-climates',
    title: 'Chiller Plant Sequencing Strategies for Healthcare Facilities in Hot Climates',
    shortDescription:
      'A draft study on sequencing, staging and part-load behaviour of chilled-water plants serving 24/7 healthcare facilities.',
    abstract:
      'Draft research outline. Healthcare facilities operate chilled-water plants under continuously changing loads, yet sequencing logic is often left at commissioning defaults. This draft explores how staging thresholds, pump configuration and minimum-load constraints interact in a hot climate, and how BMS trend data can be used to test alternative sequences without compromising redundancy.',
    objectives: [
      'Document typical sequencing constraints in a 24/7 healthcare plant.',
      'Compare staging approaches against measured part-load data.',
      'Define a safe evaluation method that protects redundancy requirements.',
    ],
    methodology: [
      'Draft — methodology under development.',
      'Retrospective analysis of BMS trend logs and plant operating schedules.',
      'Comparison of staging thresholds against measured load profiles.',
    ],
    findings: [
      'Draft — no findings have been published.',
      'This page is a working outline and is labelled as a draft throughout the site.',
    ],
    keywords: ['Chiller Plant', 'Sequencing', 'Healthcare', 'HVAC', 'Hot Climate'],
    date: '2026-08',
    displayDate: 'August 2026',
    status: 'Draft',
    cover: '/assets/research/bms-controls.jpg',
    area: 'HVAC Plant · Operations',
    pdfUrl: null,
    externalUrl: null,
    featured: false,
  },
  {
    slug: 'bacnet-cloud-predictive-maintenance',
    title: 'BACnet-to-Cloud Integration for Predictive Maintenance in Hospital IBMS',
    shortDescription:
      'An early-stage proposal for securely exposing selected BACnet points to cloud analytics for maintenance planning.',
    abstract:
      'Early-stage proposal. Hospital IBMS platforms hold years of equipment behaviour, but the data usually stays inside the supervisory layer. This proposal examines a minimal, security-conscious path for publishing selected BACnet points to a cloud analytics service, with the goal of supporting condition-based maintenance rather than adding another dashboard.',
    objectives: [
      'Define the minimum point set needed for meaningful equipment condition monitoring.',
      'Outline a secure, read-only integration path from BACnet to cloud storage.',
      'Identify governance requirements for clinical facility data.',
    ],
    methodology: [
      'Proposal — no field trial has been completed.',
      'Architecture review of BACnet/IP, gateway and cloud ingestion options.',
      'Security and data-minimisation assessment.',
    ],
    findings: [
      'Proposal stage — no results are claimed.',
      'The scope is intentionally limited to non-clinical building systems data.',
    ],
    keywords: ['BACnet', 'Cloud', 'Predictive Maintenance', 'IBMS', 'Cybersecurity'],
    date: '2026-06',
    displayDate: 'June 2026',
    status: 'In preparation',
    cover: '/assets/knowledge/automation.jpg',
    area: 'Building Automation · Research',
    pdfUrl: null,
    externalUrl: null,
    featured: false,
  },
]

export const publications: Publication[] = [
  {
    id: 'pub-smart-hvac',
    title: 'Smart HVAC with IoT-BMS for Energy Efficiency',
    abstract:
      'Manuscript in preparation based on the Smart HVAC research theme. No journal or conference submission has been made yet; this entry will be updated with the final venue, DOI and PDF when available.',
    authors: ['Sureshkumar K.'],
    date: '2026-11',
    displayDate: 'Expected 2026',
    venue: 'Venue to be confirmed',
    status: 'Manuscript in preparation',
    pdfUrl: null,
    externalUrl: null,
  },
  {
    id: 'pub-chiller-sequencing',
    title: 'Chiller Plant Sequencing Strategies for Healthcare Facilities in Hot Climates',
    abstract:
      'Working outline at proposal stage. Listed here for transparency so that draft work is not mistaken for a published paper.',
    authors: ['Sureshkumar K.'],
    date: '2026-08',
    displayDate: 'Draft · 2026',
    venue: '—',
    status: 'Proposal',
    pdfUrl: null,
    externalUrl: null,
  },
]

export const researchAreas = [
  'HVAC & Energy',
  'BMS & IoT',
  'Building Automation',
  'Smart Buildings',
  'Facility Operations',
]

export const featuredResearch = researchPapers.find((paper) => paper.featured) ?? researchPapers[0]
