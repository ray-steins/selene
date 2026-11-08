type Role = { permissions: Permission[] } | RolesMap;
type RolesMap = { [key: string]: Role };