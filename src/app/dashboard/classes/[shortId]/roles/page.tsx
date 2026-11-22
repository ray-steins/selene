import { getClassRoles } from "@/data/class/role";
import ClassRolesClient from "./ClassRoles";

export default async function ClassRoles({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params;

  const res = await getClassRoles({ slug });
  if (!res.success) return <h1>{ res.message }</h1>

  return (
    <ClassRolesClient roles={res.data} />
  )
}