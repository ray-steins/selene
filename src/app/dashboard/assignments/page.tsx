import { getUserAssignments } from "@/data/assignment";
import AssingmentPageClient from "./Assignments";

import { requireUser } from "@/data/user";
import { AssignmentWithClass } from "@/lib/assignments";

export default async function AssignmentsPage() {
  const currentUser = await requireUser();
  const res = await getUserAssignments({ userId: currentUser.id });

  return (
    <AssingmentPageClient assignments={res.data as AssignmentWithClass[]} />
  )
}