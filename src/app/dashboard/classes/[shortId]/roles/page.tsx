import { getClassRoles } from "@/data/class/role";
import ClassRolesClient from "./ClassRoles";

export default async function ClassRoles({
  params
}: {
  params: Promise<{ shortId: string }>
}) {
  const { shortId } = await params;

  const res = await getClassRoles({ shortId });
  if (!res.success) return <h1>{ res.message }</h1>

  return (
    <ClassRolesClient roles={res.data} />
  )
}