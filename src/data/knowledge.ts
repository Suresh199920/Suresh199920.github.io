import type { KnowledgeArticle, KnowledgeCategory } from '../types'

export const knowledgeCategories: {
  name: KnowledgeCategory
  description: string
}[] = [
  {
    name: 'MEP Engineering',
    description: 'Coordination, design interfaces and delivery practice.',
  },
  {
    name: 'HVAC Systems',
    description: 'Cooling plants, air systems and control fundamentals.',
  },
  {
    name: 'Building Management Systems',
    description: 'Architecture, points, alarms and operator workflows.',
  },
  {
    name: 'Building Automation',
    description: 'Protocols, controllers and integration in practice.',
  },
  {
    name: 'Mechanical Engineering',
    description: 'Applied fundamentals for building services engineers.',
  },
  {
    name: 'Fire Protection',
    description: 'Detection, suppression and safe system integration.',
  },
  {
    name: 'Electrical Systems',
    description: 'LV distribution, protection and essential power.',
  },
  {
    name: 'Smart Buildings',
    description: 'Digital operations, analytics and building performance.',
  },
  {
    name: 'Engineering Software',
    description: 'CAD, BIM and the tools that support coordination.',
  },
  {
    name: 'Technical Guides',
    description: 'Step-by-step field and commissioning references.',
  },
]

export const HVAC_GUIDE_SLUG = 'types-of-actuators-in-hvac'

/**
 * Featured field guide. This article is rendered by the dedicated
 * `HvacActuatorsGuide` page (with its own schematics, photos and comparison
 * table), while this entry supplies its Knowledge Hub card, search keywords
 * and fallback metadata.
 */
export const hvacActuatorsGuideArticle: KnowledgeArticle = {
  slug: HVAC_GUIDE_SLUG,
  title: '4 Types of Actuators in HVAC (Damper & Valve)',
  category: 'HVAC Systems',
  excerpt:
    'A field guide to spring return on/off, air volume modulating, chilled water on/off and PIBCV modulating actuators — how each works, where it is used and how to tell them apart.',
  cover: '/assets/knowledge/hvac-actuators/Types-of-Actuators-in-HVAC.jpg',
  date: '2024-03-26',
  displayDate: '26 March 2024',
  readingTime: '12 min read',
  level: 'Foundation',
  tags: ['HVAC', 'Actuators', 'Dampers', 'Valves', 'BMS', 'Controls'],
  diagram: null,
  content: [
    {
      paragraphs: [
        'Actuators are small motor devices that use little power to turn HVAC dampers and valves open or closed. On dampers they control airflow; on valves they control water flow rate. This field guide breaks down the four common types, what they must withstand and where each one belongs.',
        'The guide includes schematic equipment diagrams, reference equipment photographs, a nine-criteria comparison table and a field guide with key terms.',
      ],
    },
    {
      heading: 'Spring return on/off actuator',
      paragraphs: [
        'Used on fire and smoke dampers to shut the damper on a signal or power loss. The mechanical spring closes the damper independently of electrical power, while high-grade actuators add an electronic fusible link for secondary protection.',
      ],
      bullets: [
        'Two-position (open/closed) control with a mechanical spring return.',
        'Fire and smoke damper duty to UL 555 and UL 555S, with 350°F (176°C) and 15-second closing requirements.',
        'Motorised fire damper and actuator applications.',
      ],
    },
    {
      heading: 'Air volume modulating actuator',
      paragraphs: [
        'A non-spring-return damper actuator used on volume dampers and VAV boxes. The controller positions the damper from thermostat and air-quality signals, and many models provide position feedback and selectable control signals.',
        'Because these actuators run constantly and are scattered near occupied spaces, low power and low noise matter.',
      ],
    },
    {
      heading: 'Chilled water on/off actuator',
      paragraphs: [
        'A compact two-position actuator for chilled water ball and globe valves on fan coil units. Gradual valve closing reduces water hammer risk and lets the cooling effect degrade slowly instead of stopping suddenly.',
      ],
    },
    {
      heading: 'PIBCV modulating actuator',
      paragraphs: [
        'A modulating actuator with valve linkage used on a pressure independent balancing control valve (PIBCV). The valve compensates for differential pressure changes, holding flow close to design, and many PIBCVs require their own dedicated actuator.',
      ],
    },
  ],
  references: [
    'AircondLounge — “4 Types of Actuators in HVAC (Damper & Valve)” by Yu Chang Zhen, updated 26 March 2024.',
    'UL 555 — Fire Dampers and Ceiling Dampers (as cited in the source article).',
    'UL 555S — Smoke Dampers (as cited in the source article).',
  ],
  related: [
    'chilled-water-plant-anatomy',
    'bms-architecture-explained',
    'commissioning-checklist-hvac-bms',
  ],
}

/**
 * Technical library. These are original explanatory notes written for this
 * site, intentionally practical rather than academic. References point to
 * recognised standards and handbooks; no external links are fabricated.
 */
export const knowledgeArticles: KnowledgeArticle[] = [
  hvacActuatorsGuideArticle,
  {
    slug: 'mep-coordination-room-by-room-checklist',
    title: 'MEP Coordination: A Room-by-Room Checklist Before Installation',
    category: 'MEP Engineering',
    excerpt:
      'Most site clashes are predictable. A disciplined room-by-room review catches the expensive ones before pipe and duct are installed.',
    cover: '/assets/knowledge/engineering-site.jpg',
    date: '2026-10-02',
    displayDate: '2 October 2026',
    readingTime: '6 min read',
    level: 'Intermediate',
    tags: ['MEP', 'Coordination', 'Clash Detection', 'Site'],
    diagram: null,
    content: [
      {
        paragraphs: [
          'Coordination failures rarely begin on site. They begin when a single room is designed four times — once by the mechanical engineer, once by the electrical engineer, once by the plumber and once by the ceiling contractor — without anyone comparing the results.',
          'The checklist below is deliberately physical. It assumes drawings exist and asks whether the systems can actually coexist in the space available.',
        ],
      },
      {
        heading: 'Start with the ceiling void',
        paragraphs: [
          'The ceiling void is where most services compete. Before installation, verify the available depth against the largest combination of duct, pipe, cable tray and access clearance in each corridor and room.',
        ],
        bullets: [
          'Duct insulation thickness included, not just sheet-metal size.',
          'Drainage falls and the lowest point of the run.',
          'Valve, damper and VAV access requirements.',
          'Cable tray separation from hot water and steam lines.',
          'Light fixture and diffuser positions that do not block access.',
        ],
      },
      {
        heading: 'Walk the plant room as an operator',
        paragraphs: [
          'Plant rooms are often coordinated as a packing problem rather than a maintenance space. Stand where a technician will stand: can the pump be lifted, can the strainer be cleaned, can the sensor be replaced without dismantling a pipe?',
          'Check the removal path, not just the installed position. A chiller that fits through the door during construction may not be replaceable later without cutting a wall.',
        ],
      },
      {
        heading: 'Close the loop with a signed record',
        paragraphs: [
          'A coordination review is only useful if the outcome is recorded. Mark each room as reviewed, list the actions, assign an owner and a date, and re-check the resolved items before installation starts.',
          'This record also protects the project later: when a ceiling is opened and a valve is found behind a duct, the review history shows whether the issue was identified and accepted, or simply missed.',
        ],
        note:
          'The best clash is the one resolved on a drawing. The second best is the one resolved before the ceiling closes.',
      },
    ],
    references: [
      'ASHRAE Handbook — HVAC Systems and Equipment, current edition.',
      'CIBSE Guide B — Heating, Ventilating, Air Conditioning and Refrigeration.',
      'Project-specific coordinated services drawings and builder’s work information.',
    ],
    related: [
      'chilled-water-plant-anatomy',
      'autocad-to-revit-mep-coordination',
      'commissioning-checklist-hvac-bms',
    ],
  },
  {
    slug: 'chilled-water-plant-anatomy',
    title: 'Chilled Water Plant Anatomy: From Chiller to AHU',
    category: 'HVAC Systems',
    excerpt:
      'A walkthrough of the chilled-water loop — chillers, pumps, valves, cooling towers and the air-side interface — for engineers new to plant rooms.',
    cover: '/assets/knowledge/building-systems.jpg',
    date: '2026-09-24',
    displayDate: '24 September 2026',
    readingTime: '8 min read',
    level: 'Foundation',
    tags: ['HVAC', 'Chillers', 'Chilled Water', 'AHU', 'Cooling Tower'],
    diagram: 'chiller-plant',
    content: [
      {
        paragraphs: [
          'A chilled-water plant is a heat-moving chain. The chiller removes heat from water, the condenser rejects it outdoors, pumps move both loops, and the air-handling units transfer the cooling into occupied spaces. Understanding the chain matters more than memorising equipment names.',
        ],
      },
      {
        heading: 'The evaporator side',
        paragraphs: [
          'Return chilled water from the building enters the evaporator, gives up heat, and leaves at a lower temperature. The temperature difference between return and supply — the delta-T — is one of the most useful health indicators in the plant.',
          'A low delta-T at design load often means the plant is moving more water than the heat transfer requires. The cause may be a stuck valve, a fouled coil, a bypass or a control sequence that keeps all pumps running regardless of demand.',
        ],
        bullets: [
          'Supply and return temperatures, and the delta-T across the plant.',
          'Evaporator flow and pressure drop.',
          'Approach temperature — how close the leaving water is to the refrigerant temperature.',
          'Minimum load and short-cycling behaviour.',
        ],
      },
      {
        heading: 'The condenser side',
        paragraphs: [
          'Heat removed from the building has to go somewhere. Air-cooled chillers reject it directly; water-cooled machines use a condenser-water loop and cooling towers. In a hot climate, condenser performance has a direct effect on chiller efficiency.',
          'Monitor condenser entering-water temperature, approach, tower fan operation and water treatment. A tower that is bypassing or a fouled condenser will show up as higher condenser pressure and higher power per tonne of cooling.',
        ],
      },
      {
        heading: 'The air side is part of the plant',
        paragraphs: [
          'Chillers do not cool rooms; air-handling units do. A plant that looks efficient at the header can still waste energy if AHU valves are hunting, VAV boxes are stuck, or supply-air temperature is set lower than necessary.',
          'Check the interface: valve position versus load, supply-air temperature stability, damper response and reheat operation. Many “chiller problems” are actually air-side control problems reflected back into the water loop.',
        ],
        note:
          'Plant performance is a chain. Diagnose from the room back to the chiller, not from the chiller outward.',
      },
    ],
    references: [
      'ASHRAE Handbook — HVAC Systems and Equipment, chilled-water systems chapter.',
      'ASHRAE Guideline 22 — Instrumentation for Monitoring Central Chilled-Water Plants.',
      'CIBSE Guide B — Chilled-water systems.',
    ],
    related: [
      'bms-architecture-explained',
      'pump-fan-affinity-laws',
      'commissioning-checklist-hvac-bms',
    ],
  },
  {
    slug: 'bms-architecture-explained',
    title: 'BMS Architecture Explained: Field, Controller and Supervisory Layers',
    category: 'Building Management Systems',
    excerpt:
      'Field devices, DDC controllers, supervisory software and the network between them — a clear mental model of how a BMS is put together.',
    cover: '/assets/knowledge/automation.jpg',
    date: '2026-09-12',
    displayDate: '12 September 2026',
    readingTime: '7 min read',
    level: 'Foundation',
    tags: ['BMS', 'IBMS', 'DDC', 'BACnet', 'Architecture'],
    diagram: 'bms-architecture',
    content: [
      {
        paragraphs: [
          'When a BMS alarm appears, the first useful question is not “what is broken?” but “where in the system is it broken?”. A temperature reading can be wrong because of the sensor, the controller, the network or the supervisory software. A layered model tells you where to look.',
        ],
      },
      {
        heading: 'Layer 1 — field devices',
        paragraphs: [
          'Sensors, actuators, valves, dampers, VFDs and meters live here. They convert physical conditions into signals and commands into movement. Most persistent control problems start here, and most replacement parts are here too.',
          'Typical signals include 0–10 V, 4–20 mA, resistance temperature detectors, dry contacts and digital communications such as Modbus RTU at the device level.',
        ],
      },
      {
        heading: 'Layer 2 — controllers',
        paragraphs: [
          'DDC controllers run the control logic: PID loops, schedules, interlocks and sequences. They must keep operating even if the supervisory layer is offline. A well-designed system localises critical logic at this layer.',
          'When reviewing a controller, check point bindings, alarm limits, schedule overrides and whether the logic is documented. Undocumented custom code is a long-term operational risk.',
        ],
      },
      {
        heading: 'Layer 3 — supervisory and integration',
        paragraphs: [
          'The supervisory layer provides trends, alarms, graphics, reporting and multi-system integration. It is where operators actually work, and where IBMS platforms bring HVAC, electrical, fire and security information into one view.',
          'Integration is usually achieved through BACnet/IP, Modbus TCP, KNX gateways or vendor APIs. Each protocol adds a mapping layer, and each mapping is a place where point names and units can drift from reality.',
        ],
        bullets: [
          'A consistent point-naming convention across all controllers.',
          'Time synchronisation across the network.',
          'Alarm priorities that reflect consequence, not source system.',
          'Documented network topology and IP addressing.',
        ],
        note:
          'A BMS is only as trustworthy as its point list. Naming and mapping discipline is operational infrastructure.',
      },
    ],
    references: [
      'ASHRAE Standard 135 — BACnet, current edition.',
      'ASHRAE Guideline 13 — Specifying Building Automation Systems.',
      'BACnet International — best-practice guidance for building automation networks.',
    ],
    related: [
      'bacnet-in-practice',
      'bacnet-cloud-predictive-maintenance',
      'smart-building-maturity-path',
    ],
  },
  {
    slug: 'bacnet-in-practice',
    title: 'BACnet in Practice: Device IDs, Objects and Network Health',
    category: 'Building Automation',
    excerpt:
      'Beyond the protocol diagram: the field checks that tell you whether a BACnet network is healthy and a point is actually trustworthy.',
    cover: '/assets/research/bms-controls.jpg',
    date: '2026-08-28',
    displayDate: '28 August 2026',
    readingTime: '6 min read',
    level: 'Intermediate',
    tags: ['BACnet', 'Networking', 'BMS', 'Troubleshooting'],
    diagram: 'bacnet-network',
    content: [
      {
        paragraphs: [
          'BACnet is often introduced as a stack of layers. In a building, it is more useful to think of it as a set of addresses, objects and conversations. When a point goes stale, one of those three has usually failed.',
        ],
      },
      {
        heading: 'Addresses and device instances',
        paragraphs: [
          'Every BACnet device has a device instance number that must be unique across the internetwork. Duplicate device IDs cause intermittent discovery and confusing point failures that look like controller faults.',
          'Keep an address register: device name, instance, network number, IP address, location and responsible vendor. When a controller is replaced, update the register before the old device is removed.',
        ],
      },
      {
        heading: 'Objects and properties',
        paragraphs: [
          'A point is an object with properties. The present-value property is the reading; status-flags tell you whether that reading is reliable; the reliability property explains why it may not be. Many operators only look at present value, which is why bad data survives for so long.',
        ],
        bullets: [
          'Check status-flags before acting on an alarm.',
          'Read reliability and event-state, not just present value.',
          'Confirm units and scaling at the object level.',
          'Verify the point is writable only where it should be.',
        ],
      },
      {
        heading: 'Network health checks',
        paragraphs: [
          'On an IP network, look for latency, broadcast storms, duplicate addresses and unstable routes. On MS/TP, check baud rate consistency, termination, bias and segment length. A single mis-terminated segment can produce failures that appear across several controllers.',
          'Record a baseline when the system is healthy. Comparing against a known-good capture is faster than diagnosing from first principles during an outage.',
        ],
        note:
          'If status-flags say the value is unreliable, the alarm is about the data path — not the plant.',
      },
    ],
    references: [
      'ASHRAE Standard 135 — BACnet.',
      'BACnet International — BACnet testing and network guidance.',
      'ASHRAE Guideline 13 — Specifying Building Automation Systems.',
    ],
    related: [
      'bms-architecture-explained',
      'bacnet-cloud-predictive-maintenance',
      'commissioning-checklist-hvac-bms',
    ],
  },
  {
    slug: 'pump-fan-affinity-laws',
    title: 'Pump and Fan Affinity Laws for Building Services',
    category: 'Mechanical Engineering',
    excerpt:
      'Why a small speed reduction produces a large power reduction — and where the affinity laws stop being a reliable shortcut.',
    cover: '/assets/research/hvac-iot.jpg',
    date: '2026-08-15',
    displayDate: '15 August 2026',
    readingTime: '5 min read',
    level: 'Foundation',
    tags: ['Pumps', 'Fans', 'VFD', 'Energy', 'Fundamentals'],
    diagram: null,
    content: [
      {
        paragraphs: [
          'The affinity laws are one of the most useful shortcuts in building services. They explain why variable-speed control is so effective, and why throttling a valve or damper is an expensive way to reduce flow.',
        ],
      },
      {
        heading: 'The three relationships',
        paragraphs: [
          'For a fixed impeller diameter, flow varies approximately with speed, head or pressure with the square of speed, and shaft power with the cube of speed.',
        ],
        bullets: [
          'Flow: Q₂ / Q₁ = N₂ / N₁',
          'Head / pressure: H₂ / H₁ = (N₂ / N₁)²',
          'Power: P₂ / P₁ ≈ (N₂ / N₁)³',
        ],
      },
      {
        heading: 'What the cube means in practice',
        paragraphs: [
          'At 80% speed, power is roughly 51% of full-speed power. At 50% speed, it is roughly 12.5%. This is why VFD control on variable-load pumps and fans can deliver savings that throttling never will.',
          'But the cube law applies only to the machine, not automatically to the system. Actual savings depend on the system curve, static head, minimum flow requirements and control strategy.',
        ],
      },
      {
        heading: 'Where the shortcut breaks down',
        paragraphs: [
          'Systems with significant static head — such as some pressure-independent applications — do not follow the simple cube relationship. Neither do fixed-speed machines that are already operating far from their best efficiency point.',
          'Use affinity laws to frame the opportunity, then verify with measured power and flow. Do not promise savings from a formula alone.',
        ],
        note:
          'Speed reduction is not free: confirm minimum flow, motor cooling, bearing lubrication and controllability across the operating range.',
      },
    ],
    references: [
      'ASHRAE Handbook — HVAC Systems and Equipment, fans and pumps chapters.',
      'Hydraulic Institute — pump fundamentals and variable-speed operation guidance.',
      'Manufacturer pump and fan curves for the specific equipment.',
    ],
    related: [
      'chilled-water-plant-anatomy',
      'chiller-sequencing-small-setpoints',
      'commissioning-checklist-hvac-bms',
    ],
  },
  {
    slug: 'fire-alarm-bms-integration',
    title: 'Fire Alarm Integration with BMS: What to Monitor and What Not to Control',
    category: 'Fire Protection',
    excerpt:
      'BMS integration is valuable for awareness and response — but life-safety control must remain with the fire system. A clear boundary.',
    cover: '/assets/knowledge/fire-safety.jpg',
    date: '2026-07-30',
    displayDate: '30 July 2026',
    readingTime: '5 min read',
    level: 'Intermediate',
    tags: ['Fire Alarm', 'BMS', 'Life Safety', 'Integration'],
    diagram: null,
    content: [
      {
        paragraphs: [
          'Fire alarm systems and BMS platforms are often connected, and the connection can be genuinely useful. It can also create risk if the boundary between monitoring and control is not clearly defined.',
          'The principle is simple: life-safety functions must be self-contained and must not depend on the BMS to operate correctly.',
        ],
      },
      {
        heading: 'Safe to monitor',
        paragraphs: [
          'The BMS can display fire alarm status, zone information, device faults and system health for operator awareness. It can also log events for reporting and coordinate non-safety responses such as notifying facilities staff.',
        ],
        bullets: [
          'Alarm, supervisory and trouble status by zone.',
          'Device fault and isolation status.',
          'System health and battery/charger status where exposed.',
          'Event logging for operational reporting.',
        ],
      },
      {
        heading: 'Not safe to depend on',
        paragraphs: [
          'Smoke control, lift homing, door release and suppression release must remain under the certified fire system. The BMS may receive a signal indicating that these actions occurred, but it must not be the path that performs them.',
          'Avoid using BMS schedules or software interlocks to enable or disable fire-related outputs. Changes to life-safety logic require the fire system’s own change control, not a BMS point override.',
        ],
      },
      {
        heading: 'Document the interface',
        paragraphs: [
          'Record every hard-wired and network interface: the signal, direction, protocol, failure mode and responsible party. Test the interface as part of the integrated systems test, including what happens when the BMS is offline.',
          'A useful test question: if the BMS network fails completely, does the fire system still perform every life-safety function? The answer must be yes.',
        ],
        note:
          'BMS may observe life-safety systems. It must not be the control path for them.',
      },
    ],
    references: [
      'NFPA 72 — National Fire Alarm and Signaling Code, current edition.',
      'Local civil defence and authority-having-jurisdiction requirements.',
      'Fire alarm system cause-and-effect matrix for the project.',
    ],
    related: [
      'mep-coordination-room-by-room-checklist',
      'bms-architecture-explained',
      'commissioning-checklist-hvac-bms',
    ],
  },
  {
    slug: 'lv-distribution-basics',
    title: 'LV Distribution Basics for MEP Engineers',
    category: 'Electrical Systems',
    excerpt:
      'From transformer to final circuit: the vocabulary, protection layers and essential-power questions every MEP engineer should be able to answer.',
    cover: '/assets/knowledge/electrical.jpg',
    date: '2026-07-11',
    displayDate: '11 July 2026',
    readingTime: '7 min read',
    level: 'Foundation',
    tags: ['LV', 'Electrical', 'Distribution', 'UPS', 'Generators'],
    diagram: null,
    content: [
      {
        paragraphs: [
          'MEP engineers do not need to design electrical networks, but they do need to understand where their equipment is supplied from, what protects it, and what happens when the normal supply fails. That understanding starts with the LV distribution chain.',
        ],
      },
      {
        heading: 'The chain',
        paragraphs: [
          'Power typically arrives from the utility or transformer, enters the main distribution board, feeds sub-main boards, and finally final distribution boards that supply individual circuits. Each level has protection and a defined fault rating.',
        ],
        bullets: [
          'MDB — main distribution board, often the point of supply and metering.',
          'SMDB — sub-main distribution board feeding a floor or system.',
          'DB — final distribution board for lighting, power and equipment circuits.',
          'UPS — supplies selected loads without interruption during a transfer.',
          'Generator — supplies essential loads after start-up and transfer.',
        ],
      },
      {
        heading: 'Protection and selectivity',
        paragraphs: [
          'Protection is layered: overload, short circuit, earth fault and, where required, residual current protection. Selectivity means the device closest to a fault operates first, limiting the outage to the smallest possible section.',
          'A common coordination problem is a downstream device that is not selective with its upstream protection. The result is a small fault tripping a large board and taking unrelated systems offline.',
        ],
      },
      {
        heading: 'Essential power for building systems',
        paragraphs: [
          'For HVAC and BMS equipment, confirm which loads are essential, which are backed by UPS, and what the transfer time is. A BMS controller on a UPS may survive an outage while the network switch does not — a common cause of “communication loss” alarms during generator tests.',
          'Review the load list with the electrical engineer, including starting currents, power factor and harmonic content of VFD-driven equipment.',
        ],
        note:
          'Always verify the actual supply arrangement on site. Single-line diagrams and panel schedules are the reference, not assumptions.',
      },
    ],
    references: [
      'IEC 60364 — Low-voltage electrical installations.',
      'BS 7671 — Requirements for Electrical Installations (where applicable).',
      'Project single-line diagrams, panel schedules and protection coordination study.',
    ],
    related: [
      'mep-coordination-room-by-room-checklist',
      'fire-alarm-bms-integration',
      'commissioning-checklist-hvac-bms',
    ],
  },
  {
    slug: 'smart-building-maturity-path',
    title: 'From Smart Building to Intelligent Operations: A Maturity Path',
    category: 'Smart Buildings',
    excerpt:
      'Sensors and dashboards do not make a building intelligent. A practical maturity model from data capture to closed-loop operations.',
    cover: '/assets/knowledge/smart-city.jpg',
    date: '2026-06-19',
    displayDate: '19 June 2026',
    readingTime: '6 min read',
    level: 'Advanced',
    tags: ['Smart Buildings', 'IoT', 'Analytics', 'Operations'],
    diagram: null,
    content: [
      {
        paragraphs: [
          '“Smart building” is often used to describe the presence of technology rather than the quality of operation. A building with thousands of sensors and no maintained point list is not smart; it is instrumented but unread.',
          'A maturity path is more useful than a technology list because it describes capability, not equipment.',
        ],
      },
      {
        heading: 'Level 1 — reliable data',
        paragraphs: [
          'The foundation is a trustworthy point list, consistent naming, calibrated sensors and stable communications. Without this, every later layer produces confident nonsense.',
        ],
        bullets: [
          'Every point has an owner, unit, range and alarm limit.',
          'Network and controller health are monitored.',
          'Trend retention matches the decisions you want to make.',
        ],
      },
      {
        heading: 'Level 2 — insight',
        paragraphs: [
          'At this level the team uses trends to explain performance: plant efficiency, part-load behaviour, alarm frequency and comfort complaints. Dashboards exist, but more importantly, someone reviews them on a schedule.',
        ],
      },
      {
        heading: 'Level 3 — closed-loop operations',
        paragraphs: [
          'Insight becomes action: sequences are tuned, maintenance is condition-based, and changes are evaluated against measured outcomes. This is where energy and reliability improvements actually persist.',
          'The organisational requirement is stronger than the technical one. A building only reaches this level when operations, maintenance and engineering share the same data and the same feedback loop.',
        ],
        note:
          'Maturity is measured by decisions improved, not by data collected.',
      },
    ],
    references: [
      'ASHRAE Guideline 36 — High-Performance Sequences of Operation for HVAC Systems.',
      'ASHRAE Smart Grid / intelligent building guidance.',
      'ISO 50001 — Energy management systems (for the measurement and review cycle).',
    ],
    related: [
      'bms-architecture-explained',
      'bacnet-cloud-predictive-maintenance',
      'pump-fan-affinity-laws',
    ],
  },
  {
    slug: 'autocad-to-revit-mep-coordination',
    title: 'AutoCAD to Revit: Preparing MEP Drawings for Coordination',
    category: 'Engineering Software',
    excerpt:
      'A clean model starts before clash detection. Layer standards, reference points and file hygiene that make coordination faster.',
    cover: '/assets/knowledge/blueprint.jpg',
    date: '2026-06-04',
    displayDate: '4 June 2026',
    readingTime: '5 min read',
    level: 'Intermediate',
    tags: ['AutoCAD', 'Revit', 'BIM', 'Coordination', 'Drawings'],
    diagram: null,
    content: [
      {
        paragraphs: [
          'Clash detection software is not the hard part. The hard part is producing models and drawings clean enough that the software can compare them meaningfully. Most coordination time is spent fixing inputs, not resolving geometry.',
        ],
      },
      {
        heading: 'Agree the reference point first',
        paragraphs: [
          'Every discipline must use the same origin and coordinate system. A model that is 200 mm offset from its neighbours will generate false clashes everywhere and destroy trust in the results.',
        ],
        bullets: [
          'Confirm shared coordinates and project base point.',
          'Agree level names and elevations across disciplines.',
          'Check units and scale before linking files.',
        ],
      },
      {
        heading: 'Clean the CAD before it becomes a model',
        paragraphs: [
          'Legacy CAD files carry frozen layers, duplicate lines, exploded blocks and text used as geometry. Clean these before linking or importing. A layer standard agreed at project start saves weeks later.',
          'For MEP, separate services by system and discipline, keep insulation and hangers on distinct layers, and remove construction guides that are not part of the installation.',
        ],
      },
      {
        heading: 'Model what will be installed',
        paragraphs: [
          'A coordination model should represent the installed condition: insulation, flanges, valve bodies, access zones and maintenance clearances. Modelling only centre-lines produces a model that looks coordinated and a site that does not fit.',
          'Run clash detection in stages: hard clashes first, then clearance and access zones. Resolve by system priority and document the decision so the same clash is not reopened next week.',
        ],
        note:
          'Coordination is a data-quality discipline before it is a geometry discipline.',
      },
    ],
    references: [
      'ISO 19650 — Information management using BIM.',
      'Project BIM execution plan and CAD/BIM standards.',
      'Autodesk Revit and AutoCAD documentation for shared coordinates and linking.',
    ],
    related: [
      'mep-coordination-room-by-room-checklist',
      'commissioning-checklist-hvac-bms',
      'lv-distribution-basics',
    ],
  },
  {
    slug: 'commissioning-checklist-hvac-bms',
    title: 'Commissioning Checklist for HVAC and BMS Handover',
    category: 'Technical Guides',
    excerpt:
      'A field-ready sequence for proving HVAC plant and BMS operation before handover — including the tests teams most often skip.',
    cover: '/assets/knowledge/engineering-site.jpg',
    date: '2026-05-20',
    displayDate: '20 May 2026',
    readingTime: '8 min read',
    level: 'Intermediate',
    tags: ['Commissioning', 'HVAC', 'BMS', 'Handover', 'Testing'],
    diagram: null,
    content: [
      {
        paragraphs: [
          'Commissioning is not a final inspection. It is the process of proving that systems operate as intended, independently and together. The checklist below is a practical sequence for HVAC and BMS handover, written from the perspective of the team that will inherit the building.',
        ],
      },
      {
        heading: 'Before functional testing',
        paragraphs: [
          'Confirm that the prerequisites are complete. Testing a control sequence before the plant is clean and balanced produces results that cannot be interpreted.',
        ],
        bullets: [
          'Equipment installed, aligned and lubricated; strainers clean.',
          'Electrical terminations torqued and labelled; rotation checked.',
          'Water systems flushed, filled, vented and chemically treated.',
          'Air systems balanced and terminal units addressed correctly.',
          'BMS point-to-point checkout complete, with units and ranges verified.',
        ],
      },
      {
        heading: 'Functional performance tests',
        paragraphs: [
          'Test each sequence against its written description, including failure modes. For a chiller plant, prove staging, staging failure, pump lead/lag changeover, minimum-flow protection and standby rotation.',
          'For air systems, prove temperature and pressure control, damper and valve response, economiser operation where applicable, and safe response to sensor failure. Record actual values, not just pass/fail.',
        ],
      },
      {
        heading: 'Integrated systems test',
        paragraphs: [
          'Run the building as a system: fire alarm interface, generator transfer, BMS network failure, controller failure and power loss. Observe what the operator sees and whether alarms are accurate and actionable.',
          'This is the stage where many projects discover that a controller loses its schedule after a power cycle, or that the BMS reports a device offline while the plant continues to run. Both are handover issues, not future maintenance issues.',
        ],
      },
      {
        heading: 'The handover package',
        paragraphs: [
          'A useful handover includes as-built drawings, the final point list, control sequence documentation, alarm schedule with priorities, trend configuration, backup files, licenses and training records.',
          'Walk the operators through the system after training, not during it. Ask them to find an alarm, acknowledge it, view a trend and locate the relevant equipment. If they cannot, the handover is not complete.',
        ],
        note:
          'The goal is not a signed checklist. It is an operations team that can run the building without calling the commissioning engineer.',
      },
    ],
    references: [
      'ASHRAE Guideline 0 — The Commissioning Process.',
      'ASHRAE Guideline 11 — Field Testing of HVAC Controls Components.',
      'ASHRAE Guideline 36 — High-Performance Sequences of Operation.',
      'Project commissioning plan and cause-and-effect matrix.',
    ],
    related: [
      'chilled-water-plant-anatomy',
      'bms-architecture-explained',
      'mep-coordination-room-by-room-checklist',
    ],
  },
]

export function getKnowledgeArticle(slug: string) {
  return knowledgeArticles.find((article) => article.slug === slug)
}
