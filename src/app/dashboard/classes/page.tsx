import { getClasses } from "@/data/class"
import ClassesPageClient from "./Classes";

export default async function ClassesPage() {
  const classes = await getClasses();

  return (
    <>
      <ClassesPageClient classList={classes} />
    </>
  )
}