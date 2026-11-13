import { getClass, getUserClasses } from "@/data/class/class";
import ClassSlugClient from "./ClassSlug";
import { requireUser } from "@/data/user";

function NotInClass() {
  return (
    <div>
      <h1>You do not have access to this class.</h1>
    </div>
  )
}

export default async function ClassSlug({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const currentUser = await requireUser();
  const slug = (await params).slug;

  const res = await getClass({ slug, userId: currentUser.id });
  if (!res.success) return <h1>{ res.message }</h1>;

  const userClasses = await getUserClasses({ userId: currentUser.id });
  if (!userClasses.success) return <h1>{ userClasses.message }</h1>

  if (!userClasses.data.some(c => c.slug === slug)) return <NotInClass />;

  return (
    <>
      <ClassSlugClient data={res.data ?? undefined}/>
    </>
  )
}