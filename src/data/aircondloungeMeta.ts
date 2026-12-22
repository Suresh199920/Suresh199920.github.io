import type { KnowledgeCategory, KnowledgeLevel } from '../types'

export interface AircondloungeCategoryMeta {
  name: string
  slug: string
  siteCategory: KnowledgeCategory
  description: string
  count: number
}

export interface AircondloungeHighlight {
  slug: string
  title: string
  summary: string
  category: string
  coverSmall: string
  readingTime: string
  level: KnowledgeLevel
  displayDate: string
}

export const AIRCONDLOUNGE_SOURCE = 'AircondLounge'
export const AIRCONDLOUNGE_AUTHOR = 'Yu Chang Zhen'
export const AIRCONDLOUNGE_LAST_UPDATED = "3 July 2026"

export const aircondloungeCategories: AircondloungeCategoryMeta[] = [{"name":"HVAC Basics","slug":"hvac-basics","siteCategory":"HVAC Systems","description":"Beginner concepts, definitions, system introductions, abbreviations and simple principles.","count":44},{"name":"Mini Splits & Heat Pumps","slug":"mini-splits-heat-pumps","siteCategory":"HVAC Systems","description":"Mini splits, multi-zone systems, ductless units, VRF/VRV and heat pumps.","count":77},{"name":"Home Air Conditioning","slug":"home-air-conditioning","siteCategory":"HVAC Systems","description":"Room comfort, AC placement, residential cooling and practical homeowner advice.","count":62},{"name":"Chilled Water Systems","slug":"chilled-water-systems","siteCategory":"HVAC Systems","description":"Chillers, chilled water piping, pumps, valves, cooling towers, hydronic balancing and central plant design.","count":55},{"name":"Ductwork & Air Distribution","slug":"ductwork-air-distribution","siteCategory":"HVAC Systems","description":"Duct sizing, air distribution, static pressure, fittings, grilles, diffusers and balancing.","count":28},{"name":"Ventilation & IAQ","slug":"ventilation-iaq","siteCategory":"HVAC Systems","description":"Fresh air, ventilation, exhaust, indoor air quality, kitchen exhaust, pressurization and fire dampers.","count":21},{"name":"Project Engineering & Career","slug":"project-engineering-career","siteCategory":"MEP Engineering","description":"Project engineering, construction, drawings, career, salary and contractor workflow.","count":23},{"name":"HVAC Buying Guides","slug":"hvac-buying-guides","siteCategory":"HVAC Systems","description":"Product reviews, best lists, buying comparisons and selection guidance.","count":19},{"name":"Special HVAC Applications","slug":"special-hvac-applications","siteCategory":"HVAC Systems","description":"Special systems and unusual applications such as aircraft, stadium, solar, radiant and water heating.","count":16},{"name":"Tools and Calculators","slug":"tools-and-calculators","siteCategory":"Engineering Software","description":"Interactive calculators and tools for HVAC sizing, load, psychrometrics and energy estimates.","count":9},{"name":"HVAC Controls & Electrical","slug":"hvac-controls-electrical","siteCategory":"Building Automation","description":"Control logic, controllers, relays, valves, actuators, sensors, electrical sizing, BMS and VFDs.","count":6},{"name":"Troubleshooting & Maintenance","slug":"troubleshooting-maintenance","siteCategory":"Technical Guides","description":"Real-world faults, weak airflow, leaks, maintenance, servicing and performance checks.","count":5},{"name":"HVAC Design & Calculations","slug":"hvac-design-calculations","siteCategory":"Mechanical Engineering","description":"Technical design calculations, sizing logic, psychrometrics, cooling load and engineering methodology.","count":2}]

export const aircondloungeHighlights: AircondloungeHighlight[] = [{"slug":"best-portable-ac","title":"5 Best Portable Air Conditioners (2026): Top Pick for Every Room","summary":"The best portable ACs in 2026 use dual-hose airflow and inverter compressors for better cooling performance, temperature control and efficiency. The DOE or SACC capacity is more useful than the larger ASHRAE rating when comparing portable air conditioners because it better represents their effective cooling performance.","category":"HVAC Buying Guides","coverSmall":"https://aircondlounge.com/wp-content/uploads/2025/03/5-Best-Portable-Air-Conditioners-2026-Top-Pick-for-Every-Room-600x400.webp","readingTime":"2 min read","level":"Foundation","displayDate":"3 July 2026"},{"slug":"mini-split-alternatives","title":"Mini Split Alternatives: 4 Best Options Compared","summary":"In most cases, U-shaped inverter window air conditioners are the best alternative to mini splits. Lastly, a packaged terminal heat pump is a viable alternative to a mini split for efficient heating.","category":"Mini Splits & Heat Pumps","coverSmall":"https://aircondlounge.com/wp-content/uploads/2026/06/Mini-Split-Alternatives-4-Best-Options-Compared-600x400.webp","readingTime":"9 min read","level":"Intermediate","displayDate":"30 June 2026"},{"slug":"psychrometric-chart","title":"Psychrometric Chart","summary":"Use this free interactive psychrometric chart to analyze the temperature, moisture content, relative humidity, wet-bulb temperature, dew point, enthalpy, and specific volume of moist air. Move across the chart to inspect air properties, switch between IP and SI units, and zoom into any area for closer analysis.","category":"Tools and Calculators","coverSmall":"/assets/knowledge/aircondlounge/psychrometric-chart.svg","readingTime":"27 min read","level":"Foundation","displayDate":"23 June 2026"}]

export const aircondloungeStats = {
  total: 366,
  categories: aircondloungeCategories.length,
  lastUpdated: AIRCONDLOUNGE_LAST_UPDATED,
}
