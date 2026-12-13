import { AssignmentStatus } from "@/generated/prisma/client";
import { ClipboardCheck, Clock, LucideIcon, TriangleAlert } from "lucide-react";

export const AssignmentStatusMap = {
  COMPLETED: { label: 'Completed', icon: ClipboardCheck, color: 'var(--color-primary)' },
  PENDING: { label: 'Pending', icon: Clock, color: 'var(--color-mute)'},
  PASTDUE: { label: 'Overdue', icon: TriangleAlert, color: 'var(--color-semantic-danger)' }
} as Record<AssignmentStatus, {
  label: string,
  icon: LucideIcon,
  color: string
}>;