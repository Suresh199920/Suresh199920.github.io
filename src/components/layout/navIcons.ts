import {
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  House,
  Layers,
  Mail,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { NavItem } from '../../types'

export const navIcons: Record<NavItem['icon'], LucideIcon> = {
  home: House,
  briefcase: BriefcaseBusiness,
  graduation: GraduationCap,
  users: Users,
  layers: Layers,
  book: BookOpen,
  mail: Mail,
}
