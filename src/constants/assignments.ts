import { AssignmentStatus } from "@/generated/prisma";
import { ClipboardCheck, Clock, LucideIcon, TriangleAlert } from "lucide-react";

export const AssignmentStatusMap = {
  COMPLETED: { label: 'Completed', icon: ClipboardCheck },
  PENDING: { label: 'Pending', icon: Clock},
  PASTDUE: { label: 'Overdue', icon: TriangleAlert }
} as Record<AssignmentStatus, {
  label: string,
  icon: LucideIcon
}>;