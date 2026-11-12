import { AssignmentStatus } from "@/generated/prisma/client";
import type { Assignment, AssignmentType, Class } from "@/generated/prisma/client";
import { addDays, getStartAndEndOfDate } from "./utils/dateUtils";

export type AssignmentWithClass = ({
    classes: Class[]
} & Assignment);

export type AssignmentDueFilterMode = 'day' | 'tomorrow' | 'week' | 'month';

export const AssignmentTypes: AssignmentType[] = ['HOMEWORK', 'PERFORMANCETASK'];

export const AssignmentStatusColors: Record<AssignmentStatus, string> = {
  COMPLETED: 'var(--color-semantic-ok)',
  PASTDUE: 'var(--color-semantic-warning)',
  PENDING: 'var(--color-mute)'
}

export const AssignmentMappedTypes: Record<AssignmentType, string> = {
  HOMEWORK: 'Homework',
  PERFORMANCETASK: 'Performance Task',
}

export function filterAssignmentOnDue(
  assignments: AssignmentWithClass[], 
  mode: AssignmentDueFilterMode
) {
  const filterToday = (a: AssignmentWithClass[]) => {
    const dateToday = new Date();

    return a.filter(v => v.submissionDate.toDateString() === dateToday.toDateString());
  }
  const filterTomorrow = (a: AssignmentWithClass[]) => {
    const today: Date = new Date()
    const tom: Date = new Date(today)

    tom.setDate(tom.getDate() + 1)

    return a.filter(v => v.submissionDate.toDateString() === tom.toDateString());
  }
  const filterWeek = (a: AssignmentWithClass[]) => {
    const { start, end } = getStartAndEndOfDate('week', true);

    return a.filter(v => {
      if (v.submissionDate >= start && v.submissionDate <= end) return v;
    })
  }
  const filterMonth = (a: AssignmentWithClass[]) => {
    const { start, end } = getStartAndEndOfDate('month', true)

    return a.filter(v => {
      if (v.submissionDate >= start && v.submissionDate <= end) return v;
    })
  }

  const values: Record<AssignmentDueFilterMode, AssignmentWithClass[]> = {
    'day': filterToday(assignments),
    'tomorrow': filterTomorrow(assignments),
    'week': filterWeek(assignments),
    'month': filterMonth(assignments)
  }

  return values[mode];
}

export function verifyAssignmentStatus<T extends AssignmentWithClass>(
  assignment: T,
  completedShortIds: ReadonlySet<string>,
): T {
  const status = completedShortIds.has(assignment.shortId)
    ? "COMPLETED"
    : addDays(assignment.submissionDate, 1) < new Date()
      ? "PASTDUE"
      : "PENDING";

  return { ...assignment, status };
}