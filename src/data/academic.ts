import type { AcademicDocument, DocumentCategory, Qualification } from '../types'

/**
 * Education history — taken from the existing professional portfolio.
 * Dates and institutions are intentionally not embellished.
 */
export const qualifications: Qualification[] = [
  {
    id: 'btech-mechanical',
    qualification: 'B.Tech (Hons) — Mechanical Engineering',
    institution: 'Lincoln University College',
    period: 'Dec 2025 — Present',
    description:
      'Currently pursuing a B.Tech in Mechanical Engineering to deepen system design, thermodynamics and analytical capability alongside full-time building services work.',
    documentUrl: null,
    documentLabel: 'Enrolment document not published',
    status: 'In progress',
  },
  {
    id: 'mep-quantity-surveying',
    qualification: 'Certificate — MEP Quantity Surveying',
    institution: 'Eclipse Education',
    period: 'Jun 2024 — Sep 2024',
    description:
      'Certified in MEP quantity surveying, cost estimation and BOQ preparation for mechanical, electrical and plumbing packages.',
    documentUrl: null,
    documentLabel: 'Certificate not published',
    status: 'Completed',
  },
  {
    id: 'mep-skills-upgrade',
    qualification: 'Skills Upgrade — MEP Engineering',
    institution: 'Eclipse Education',
    period: 'Aug 2025',
    description:
      'Advanced skills upgrade covering current MEP engineering practices, coordination workflows and documentation standards.',
    documentUrl: null,
    documentLabel: 'Certificate not published',
    status: 'Completed',
  },
  {
    id: 'hnd-building-services',
    qualification: 'HND — Building Services Engineering Technology',
    institution: 'University College of Jaffna',
    period: 'Mar 2019 — Jan 2024',
    description:
      'Higher National Diploma focused on building services, MEP and HVAC engineering — the foundation for my work in mechanical systems and building automation.',
    documentUrl:
      'https://drive.google.com/file/d/1OgjVjrFgTez_2i_-Yts0HKiMCg3TbF3n/view?usp=sharing',
    documentLabel: 'View HND certificate',
    status: 'Completed',
  },
]

export const documentCategories: DocumentCategory[] = [
  'Degree Certificates',
  'Diplomas',
  'Transcripts',
  'Training Certificates',
  'Other Academic Documents',
]

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view?usp=sharing`

/**
 * Academic document library. Google Drive links are the engineer's own
 * certificate files carried over from the existing portfolio. Entries with
 * no file are shown as "not published" rather than with a broken link.
 */
export const academicDocuments: AcademicDocument[] = [
  {
    id: 'hnd-certificate',
    title: 'HND — Building Services Engineering Technology',
    category: 'Diplomas',
    issuedBy: 'University College of Jaffna',
    date: '2024',
    description:
      'Higher National Diploma certificate in Building Services Engineering Technology.',
    fileUrl: null,
    externalUrl: drive('1OgjVjrFgTez_2i_-Yts0HKiMCg3TbF3n'),
    fileLabel: 'Google Drive',
  },
  {
    id: 'hnd-transcript',
    title: 'HND academic transcript',
    category: 'Transcripts',
    issuedBy: 'University College of Jaffna',
    date: '2024',
    description:
      'Official transcript for the Higher National Diploma programme. Add the PDF to the document library to enable preview and download.',
    fileUrl: null,
    externalUrl: null,
    fileLabel: 'Not published',
  },
  {
    id: 'btech-enrolment',
    title: 'B.Tech (Hons) Mechanical Engineering — enrolment',
    category: 'Degree Certificates',
    issuedBy: 'Lincoln University College',
    date: '2025',
    description:
      'Programme in progress since December 2025. The degree certificate will be added on completion.',
    fileUrl: null,
    externalUrl: null,
    fileLabel: 'In progress',
  },
  {
    id: 'bacnet-basics',
    title: 'BACnet Basics',
    category: 'Training Certificates',
    issuedBy: 'BACnet International',
    date: '2024',
    description:
      'Foundation certification covering the BACnet building automation protocol.',
    fileUrl: null,
    externalUrl: drive('18h5Wozl0Y0eGkp0CCDMUvzf8TPs15rBb'),
    fileLabel: 'Google Drive',
  },
  {
    id: 'bacnet-cybersecurity',
    title: 'BACnet Cybersecurity',
    category: 'Training Certificates',
    issuedBy: 'BACnet International',
    date: '2024',
    description:
      'Security practices for BACnet building automation networks.',
    fileUrl: null,
    externalUrl: drive('1pvhSqeFZq6gnTmcW6N8lKJm9HL99M5eD'),
    fileLabel: 'Google Drive',
  },
  {
    id: 'knx-ets6',
    title: 'ETS6 eCampus — KNX',
    category: 'Training Certificates',
    issuedBy: 'KNX Association',
    date: '2025',
    description:
      'KNX building automation design and configuration using ETS6.',
    fileUrl: null,
    externalUrl: drive('1dIin__TrbMLSd2sDge21iNjDWXgETbdc'),
    fileLabel: 'Google Drive',
  },
  {
    id: 'safety-health',
    title: 'Safety & Health for Engineers',
    category: 'Training Certificates',
    issuedBy: 'Professional Training',
    date: '2024',
    description:
      'Occupational safety and health principles for engineering practice.',
    fileUrl: null,
    externalUrl: drive('197IX7fvotiA2AIy4R1uFKxNTpp1Vyase'),
    fileLabel: 'Google Drive',
  },
  {
    id: 'project-management',
    title: 'Project Management Webinar',
    category: 'Training Certificates',
    issuedBy: 'Professional Training',
    date: '2024',
    description:
      'Project management fundamentals applied to engineering projects.',
    fileUrl: null,
    externalUrl: drive('16YjLgyZ5Z61Naa88u0iD8GNP9gLBg09n'),
    fileLabel: 'Google Drive',
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning for Engineers',
    category: 'Training Certificates',
    issuedBy: 'Professional Training',
    date: '2025',
    description:
      'Machine learning fundamentals applied to engineering and building systems.',
    fileUrl: null,
    externalUrl: drive('1RTnOp-zTxgunOeUN_2ebtKE8k_lYsuv_'),
    fileLabel: 'Google Drive',
  },
  {
    id: 'facility-manager-bas',
    title: "Facility Manager's Guide to BAS",
    category: 'Training Certificates',
    issuedBy: 'Professional Training',
    date: '2025',
    description:
      'Practical guide to building automation systems for facility management teams.',
    fileUrl: null,
    externalUrl: drive('1_hkJCDwNstPD4VHrz8HPTNHclMPgOTkq'),
    fileLabel: 'Google Drive',
  },
  {
    id: 'mep-qs-certificate',
    title: 'Certificate — MEP Quantity Surveying',
    category: 'Other Academic Documents',
    issuedBy: 'Eclipse Education',
    date: '2024',
    description:
      'MEP cost estimation and quantity surveying certification. A PDF copy can be added to the library.',
    fileUrl: null,
    externalUrl: null,
    fileLabel: 'Not published',
  },
]

export const academicStats = {
  qualifications: qualifications.length,
  certificates: academicDocuments.filter((doc) => doc.externalUrl).length,
  research: 3,
}
