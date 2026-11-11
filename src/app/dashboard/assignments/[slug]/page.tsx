import { getAssignment } from "@/data/assignment";
import AssignmentSlugClient from "./AssignmentSlug";
import { requireUser } from "@/data/user";

export default async function AssignmentSlug({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const user = await requireUser();

  const slug = (await params).slug;
  const res = await getAssignment({ slug, userId: user.id });
  
  if (!res.success) return <h1>{ res.message }</h1>;

  return (
    <>
      <AssignmentSlugClient data={res.data ?? undefined} />
    </>
  )
}