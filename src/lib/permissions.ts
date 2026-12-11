export function mapPermissions(
  permissionMap: PermissionsMap
): string[] {
  const { materials, permissions } = permissionMap;

  const map = (
    items: Materials = materials,
    key?: string
  ) => {
     return Object.entries(items).flatMap(([k, v]): string[] => {
      if (typeof v === 'object') return map(v, k);

      return permissions.flatMap(permission => { 
        return [
          `${key}:${permission}`, 
          `${key}:${v}:${permission}`
        ] 
      });
    });
  }

  return map();
}