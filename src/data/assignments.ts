import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import { AssignmentWithClass } from "@/lib/assignments";
import { addDays } from "@/lib/utils/dateUtils";
import { Assignment } from "@/generated/prisma/client";

export type AssignmentComplete = Awaited<ReturnType<typeof getAssignmentBySlug>>

export function verifyAssignmentStatus<T extends AssignmentWithClass>(
  assignment: T,
  completedSlugs: ReadonlySet<string>,
): T {
  const status = completedSlugs.has(assignment.slug)
    ? "COMPLETED"
    : addDays(assignment.submissionDate, 1) < new Date()
      ? "PASTDUE"
      : "PENDING";

  return { ...assignment, status };
}

const defaultAssignmentSelect = {
  title: true,
  description: true,
  classes: true,
  status: true,
  submissionDate: true,
  slug: true,
} satisfies Prisma.AssignmentSelect

export type AssignmentType = Prisma.AssignmentGetPayload<{ select: typeof defaultAssignmentSelect }>;

export async function getAssignments<T extends Prisma.AssignmentSelect>(select?: T) {
  return await prisma.assignment.findMany({
    select: select ?? defaultAssignmentSelect,
    orderBy: { submissionDate: 'asc' }
  });
}

export async function getPaginatedAssignments(
  cursor: string,
  limit: number = 10,
): Promise<{
  assignments: Assignment[],
  nextCursor: string | null
}> {
  const paginatedAssignmentQuery: Prisma.AssignmentFindManyArgs = {
    take: limit,
    orderBy: { submissionDate: 'asc' },
    cursor: { id: cursor },
    skip: 1
  }

  const paginatedAssignments = await prisma.assignment.findMany(paginatedAssignmentQuery);

  const nextCursor = paginatedAssignments.length === limit ? paginatedAssignments[paginatedAssignments.length - 1].id : null;

  return { 
    assignments: paginatedAssignments,
    nextCursor
   }
}

export async function getAssignmentBySlug(slug: string, userId?: string) {
  const assignment = await prisma.assignment.findUnique(
    { where: { slug },
    include: {
      classes: {
        include: {
          users: {
            select: { id: true, completedAssignments: true }
          }
        }
      }
    }
  });
  if (!assignment) return null;

  if (userId) {
    const users = assignment.classes.flatMap(v => v.users.map(v => v));
    const user = users.find(v => v.id === userId);
    
    if (!user) return;

    const completedAssignmentSlugs = new Set(user.completedAssignments.map(assignment => assignment.slug));

    return verifyAssignmentStatus(assignment, completedAssignmentSlugs);
  }

  return assignment;
}