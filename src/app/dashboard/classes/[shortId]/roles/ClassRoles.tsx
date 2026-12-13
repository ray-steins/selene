import type { CompactClassRoles } from "@/data/class/role-config";
import { sortPrefixMapArray } from "@/lib/utils/prefix";
import { capitalize } from "@/lib/utils/stringUtils";

function Permissions({
  permissions,
  level = 0,
}: {
  permissions: Record<string, string | object>,
  level?: number,
}) {
  const permGroup: ({ name: string, record: Record<string, string | object> })[] = [];

  return (
    <div>
      {Object.entries(permissions).map(([k, v], index) => {
        const valueIsObject = typeof v === 'object';

        if (valueIsObject) permGroup.push({name: k, record: v as any}); 

        return (
          <div key={`${k}-${index}`} style={{ display: 'flex' }}>
            {!valueIsObject && <span>{ k }</span>}
          </div>
        )
      })}
      {permGroup.map((group, i) => {
        return (
          <div key={`${group.name, i}`} style={{paddingLeft: `${level * 1}rem`}}>
            <h4>{ group.name }</h4>
            <Permissions 
              key={`${group}-${i}`}
              permissions={group.record}

              level={level + 1}
            />
          </div>       
        )
      })}      
    </div>
  )
}

export default function ClassRolesClient({
  roles
}: {
  roles: CompactClassRoles
}) {
  return (
    <div>
      {roles.map(v => {
        const name = capitalize(v.name);

        const permissionNames = v.permissions.map(v => v.name);
        const sortedPermissions = sortPrefixMapArray(
          permissionNames.map(name => [name, String(0)] as [string, FormDataEntryValue]), ':'
        );

        return (
          <div key={v.id}>
            <h1>{ name }</h1>
            <Permissions permissions={sortedPermissions} />
          </div>
        )
      })}
    </div>
  )
}