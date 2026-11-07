import { ROUTES } from "@/constants/app";
import AssingmentPageClient from "./Assignments";

import { getCurrentUserFromServer, getUserAssignments, getUserClasses } from "@/data/user";
import { AssignmentWithClass } from "@/lib/assignments";
import { redirect } from "next/navigation";

export default async function AssignmentsPage() {
  const currentUser = await getCurrentUserFromServer();
  if (!currentUser) redirect(ROUTES.auth.signin);
    
  const assignments = await getUserAssignments(currentUser!.id);

  return (
    <AssingmentPageClient assignments={assignments as AssignmentWithClass[]} />
  )
}