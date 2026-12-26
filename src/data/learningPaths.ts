export type LearningPathAccent = 'cyan' | 'violet' | 'magenta'

export interface LearningPathStep {
  slug: string
  title: string
  readingTime: string
  focus: string
}

export interface LearningPath {
  id: string
  title: string
  description: string
  audience: string
  accent: LearningPathAccent
  steps: LearningPathStep[]
}

/**
 * Curated reading orders through the native Knowledge Hub articles. Step
 * titles and reading times mirror src/data/knowledge.ts so the paths stay
 * honest about what each article covers.
 */
export const learningPaths: LearningPath[] = [
  {
    id: 'bms-controls-foundations',
    title: 'BMS & Controls Foundations',
    description:
      'Build a working mental model of building automation: the layers of a BMS, how BACnet devices are addressed, where actuators sit, and how fire alarm interfaces should be handled.',
    audience: 'Graduate engineers, facility engineers and anyone moving into controls.',
    accent: 'cyan',
    steps: [
      {
        slug: 'bms-architecture-explained',
        title: 'BMS Architecture Explained: Field, Controller and Supervisory Layers',
        readingTime: '7 min read',
        focus: 'See how field devices, controllers and supervisory software fit together.',
      },
      {
        slug: 'bacnet-in-practice',
        title: 'BACnet in Practice: Device IDs, Objects and Network Health',
        readingTime: '6 min read',
        focus: 'Read a device list and network health report with confidence.',
      },
      {
        slug: 'types-of-actuators-in-hvac',
        title: '4 Types of Actuators in HVAC (Damper & Valve)',
        readingTime: '12 min read',
        focus: 'Match the actuator type to dampers, valves and fail-safe requirements.',
      },
      {
        slug: 'fire-alarm-bms-integration',
        title: 'Fire Alarm Integration with BMS: What to Monitor and What Not to Control',
        readingTime: '5 min read',
        focus: 'Keep life-safety boundaries clear in BMS cause-and-effect matrices.',
      },
      {
        slug: 'smart-building-maturity-path',
        title: 'From Smart Building to Intelligent Operations: A Maturity Path',
        readingTime: '6 min read',
        focus: 'Move from connected devices to trustworthy, data-led operations.',
      },
    ],
  },
  {
    id: 'hvac-plant-efficiency',
    title: 'HVAC Plant & Efficiency',
    description:
      'Follow the water and air from the chiller plant to the terminal units, then learn where energy is won or lost and how to prove performance before handover.',
    audience: 'MEP engineers, HVAC technicians and commissioning teams.',
    accent: 'violet',
    steps: [
      {
        slug: 'chilled-water-plant-anatomy',
        title: 'Chilled Water Plant Anatomy: From Chiller to AHU',
        readingTime: '8 min read',
        focus: 'Trace the chilled-water loop and the purpose of each plant component.',
      },
      {
        slug: 'pump-fan-affinity-laws',
        title: 'Pump and Fan Affinity Laws for Building Services',
        readingTime: '5 min read',
        focus: 'Understand why small speed changes create large power savings.',
      },
      {
        slug: 'types-of-actuators-in-hvac',
        title: '4 Types of Actuators in HVAC (Damper & Valve)',
        readingTime: '12 min read',
        focus: 'Connect valve and damper control choices to plant performance.',
      },
      {
        slug: 'commissioning-checklist-hvac-bms',
        title: 'Commissioning Checklist for HVAC and BMS Handover',
        readingTime: '8 min read',
        focus: 'Prove sequences, failures and operator readiness before handover.',
      },
    ],
  },
  {
    id: 'mep-delivery-coordination',
    title: 'MEP Delivery & Coordination',
    description:
      'A practical route through drawing preparation, room-by-room coordination, electrical distribution and final commissioning so services fit and work in the building.',
    audience: 'MEP coordinators, design engineers and site engineers.',
    accent: 'magenta',
    steps: [
      {
        slug: 'mep-coordination-room-by-room-checklist',
        title: 'MEP Coordination: A Room-by-Room Checklist Before Installation',
        readingTime: '6 min read',
        focus: 'Walk a room with a repeatable checklist before services are installed.',
      },
      {
        slug: 'autocad-to-revit-mep-coordination',
        title: 'AutoCAD to Revit: Preparing MEP Drawings for Coordination',
        readingTime: '5 min read',
        focus: 'Clean drawings and set up models so coordination does not stall.',
      },
      {
        slug: 'lv-distribution-basics',
        title: 'LV Distribution Basics for MEP Engineers',
        readingTime: '7 min read',
        focus: 'Read single-line diagrams and coordinate power with mechanical services.',
      },
      {
        slug: 'commissioning-checklist-hvac-bms',
        title: 'Commissioning Checklist for HVAC and BMS Handover',
        readingTime: '8 min read',
        focus: 'Close out the project with integrated tests and a usable handover.',
      },
    ],
  },
]

export const learningPathCount = learningPaths.length
export const learningPathStepCount = learningPaths.reduce(
  (total, path) => total + path.steps.length,
  0,
)
