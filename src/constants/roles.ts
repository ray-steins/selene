import { PrefixMap } from "@/lib/utils/prefix"
import { RolesMap } from "@/types/Roles"

const ClassPermissions = {
  viewOnly: ['view'],
  fullPermission: ['view', 'update', 'write', 'delete']
} satisfies Record<string, Permission[]>

export const ClassRolePermissions = {
  member: {
    class: {
      permissions: ClassPermissions.viewOnly,
      assignments: { permissions: ClassPermissions.viewOnly }      
    }
  },
  editor: {
    class: {
      permissions: ClassPermissions.viewOnly,
      assignments: { permissions: ClassPermissions.fullPermission }      
    }
  },
  head: {
    class: { 
      permissions: ClassPermissions.fullPermission,
      assignments: { permissions: ClassPermissions.fullPermission }      
    }
  }
} as const satisfies RolesMap