import type { NavItem } from '../types'

export const navigation: NavItem[] = [
  {
    label: 'Home',
    to: '/',
    icon: 'home',
    description: 'Portfolio overview',
  },
  {
    label: 'Professional',
    to: '/professional',
    icon: 'briefcase',
    description: 'Experience, projects & certifications',
  },
  {
    label: 'Academic',
    to: '/academic',
    icon: 'graduation',
    description: 'Education, research & documents',
  },
  {
    label: 'Social',
    to: '/social',
    icon: 'users',
    description: 'Gallery, videos & writing',
  },
  {
    label: 'Projects',
    to: '/projects',
    icon: 'layers',
    description: 'Websites & apps to launch',
  },
  {
    label: 'Knowledge Hub',
    to: '/knowledge-hub',
    icon: 'book',
    description: 'Technical library',
  },
  {
    label: 'Contact',
    to: '/contact',
    icon: 'mail',
    description: 'Get in touch',
  },
]

export const footerNavigation: Array<{ label: string; to: string; external?: boolean }> = [
  { label: 'Professional', to: '/professional' },
  { label: 'Academic', to: '/academic' },
  { label: 'Social', to: '/social' },
  { label: 'Projects', to: '/projects' },
  { label: 'Knowledge Hub', to: '/knowledge-hub' },
  { label: 'Contact', to: '/contact' },
]
