import type { Role, RolesMap } from "@/types/Roles";

export function mapRolePermissions(roleMap: RolesMap, permissions: string[]) {
  const mapRole = (
    items: Role,
    key?: string
  ): string[] => {
    return Object.entries(items).flatMap(([k, v]): string[] => {
      if ('permissions' in v) return mapRole(v, `${key ? `${key}:` : ''}${k}`);

      return ((v as string[]).flatMap(v => {
        const name = `${key}:${v}`;

        return permissions.includes(name) ? [name] : [];
      }));
    })
  }

  return Object.fromEntries(
    Object.entries(roleMap).map(([role, value]) => {
      return [role, mapRole(value)];
    })
  );
}