import { getClasses } from "@/data/class/class"
import ClassesPageClient from "./Classes";

export default async function ClassesPage() {
  const res = await getClasses();
  if (!res.success) throw new Error(res.message);

  return (
    <>
      <ClassesPageClient classList={res.data} />
    </>
  )
}