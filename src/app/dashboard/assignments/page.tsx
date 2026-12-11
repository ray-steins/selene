import { getUserAssignments } from "@/data/assignment";
import AssingmentPageClient from "./Assignments";

import { requireUser } from "@/data/user";
import { AssignmentWithClass } from "@/lib/assignments";

export default async function AssignmentsPage() {
  const currentUser = await requireUser();
  const assignments = getUserAssignments({ userId: currentUser.id }).then((res) => {
    return (res.data ?? []) as AssignmentWithClass[];
  });

  return (
    <AssingmentPageClient assignments={assignments} />
  );
}