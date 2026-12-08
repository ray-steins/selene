import { Folder, LayoutDashboard, LucideIcon, Shapes } from "lucide-react";
import { RESOURCE_ICONS } from "./icons";

interface AppNavigationItem {
  readonly name: string,
  readonly path: string,
  readonly icon: LucideIcon
}

const APP_DATA = {
  name: 'Selene',
  version: '1.0'
} as const

export const ROUTES = {
  auth: {
    signin: '/auth/signin',
    signup: '/auth/signup'
  },
  dashboard: {
    base: '/dashboard',
    assignments: '/dashboard/assignments',
    classes: '/dashboard/classes',
    collections: '/dashboard/collections'
  }
} as const

export const APP_NAVIGATION_ROUTES: Record<string, Record<string, AppNavigationItem>> = {
  dashboard: {
    base: {
      name: 'Dashboard',
      path: ROUTES.dashboard.base,
      icon: LayoutDashboard
    },
    assignments: {
      name: 'Assignments',
      path: ROUTES.dashboard.assignments,
      icon: RESOURCE_ICONS.assignment
    },
    classes: {
      name: 'Classes',
      path: ROUTES.dashboard.classes,
      icon: RESOURCE_ICONS.class
    },
    collections: {
      name: 'Collections',
      path: ROUTES.dashboard.collections,
      icon: RESOURCE_ICONS.collection
    }
  }
}

export const APP_CONFIGS = {
  paginate: {
    DEFAULT_LIMIT: 10,
    MAX_LIMIT: 30
  },
  nanoid: {
    CHARS: 'abcdefghjklmnopqrstuvwxyz123456789',
    LENGTH: 6
  }
}