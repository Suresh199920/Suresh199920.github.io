const fallbackByCategory: Record<string, string> = {
  'HVAC Basics': '/assets/knowledge/building-systems.jpg',
  'Mini Splits & Heat Pumps': '/assets/knowledge/building-systems.jpg',
  'Home Air Conditioning': '/assets/knowledge/building-systems.jpg',
  'Chilled Water Systems': '/assets/knowledge/building-systems.jpg',
  'Ductwork & Air Distribution': '/assets/knowledge/building-systems.jpg',
  'Ventilation & IAQ': '/assets/knowledge/building-systems.jpg',
  'Project Engineering & Career': '/assets/knowledge/engineering-site.jpg',
  'HVAC Buying Guides': '/assets/knowledge/smart-city.jpg',
  'Special HVAC Applications': '/assets/knowledge/smart-city.jpg',
  'Tools and Calculators': '/assets/knowledge/engineering-site.jpg',
  'HVAC Controls & Electrical': '/assets/knowledge/automation.jpg',
  'Troubleshooting & Maintenance': '/assets/knowledge/engineering-site.jpg',
  'HVAC Design & Calculations': '/assets/knowledge/blueprint.jpg',
}

/** Local editorial artwork used if an AircondLounge cover cannot be loaded. */
export function aircondloungeFallbackCover(category: string) {
  return fallbackByCategory[category] ?? '/assets/knowledge/building-systems.jpg'
}
