import { getClasses } from "@/data/class"
import ClassesPageClient from "./Classes";
import { getCurrentUserFromServer } from "@/data/user";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/app";

/** Class without `id` */
export type ClassType = {
  name: string,
  slug: string
}

export default async function ClassesPage() {
  const currentUser = await getCurrentUserFromServer();
  const classes = await getClasses();

  if (!currentUser) redirect(ROUTES.auth.signin);

  return (
    <>
      <ClassesPageClient classList={classes} currentUserId={currentUser.id} />
    </>
  )
}