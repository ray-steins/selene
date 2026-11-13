import { ClassRolePermissions } from "@/constants/roles";

export type Role = { permissions: Permission[] } | RolesMap;
export type RolesMap = { [key: string]: Role };

export type DefaultClassRoles = keyof typeof ClassRolePermissions;