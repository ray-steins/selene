import { getAssignment } from "@/data/assignment";
import AssignmentSlugClient from "./AssignmentSlug";
import { requireUser } from "@/data/user";

export default async function AssignmentSlug({
  params
}: {
  params: Promise<{ shortId: string }>
}) {
  const user = await requireUser();

  const shortId = (await params).shortId;
  const res = await getAssignment({ shortId, userId: user.id });
  
  if (!res.success) return <h1>{ res.message }</h1>;

  return (
    <>
      <AssignmentSlugClient data={res.data ?? undefined} />
    </>
  )
}