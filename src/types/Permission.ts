type Permission = 
  | 'view'
  | 'write'
  | 'update'
  | 'delete'

type Materials = { [key: string]: Materials } | string[]

type PermissionsMap = {
  permissions: Permission[]
  materials: Materials
}