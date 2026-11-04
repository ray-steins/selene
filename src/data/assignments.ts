import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import { AssignmentWithClass } from "@/lib/assignments";
import { addDays } from "@/lib/utils/dateUtils";
import { Assignment } from "@/generated/prisma/client";

export type AssignmentComplete = Awaited<ReturnType<typeof getAssignmentBySlug>>

export async function verifyAssignmentStatus<T extends AssignmentWithClass>(assignment: T, userId: string): Promise<T> {
  const submissionDate = assignment.submissionDate;

  const userCompletedAssignments = (await prisma.user.findUnique({ where: { id: userId } ,
    select: {
      completedAssignments: true
    }
  }))?.completedAssignments;
  if (!userCompletedAssignments) return assignment;

  if (userCompletedAssignments.some(v => v.slug === assignment.slug)) {
    return { ...assignment, status: 'COMPLETED' };
  }
  if (addDays(submissionDate, 1) < new Date() && assignment.status !== 'COMPLETED') {
    return { ...assignment, status: 'PASTDUE' };
  }

  return assignment;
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
    select: select ?? defaultAssignmentSelect
  });
}

export async function getPaginatedAssignments(
  cursor: string,
  limit: number = 10,
): Promise<{
  assignments: Assignment[],
  nextCursor: string | null
}> {
  const query: Prisma.AssignmentFindManyArgs = {
    take: limit,
    orderBy: { submissionDate: 'asc' },
    cursor: { id: cursor },
    skip: 1
  }

  const paginatedAssignments = await prisma.assignment.findMany(query);

  const nextCursor = paginatedAssignments.length === limit ? paginatedAssignments[paginatedAssignments.length - 1].id : null;

  return { 
    assignments: paginatedAssignments,
    nextCursor
   }
}

export async function getAssignmentBySlug(slug: string, userId?: string) {
  const assignment = await prisma.assignment.findUnique({ where: { slug },
    include: {
      classes: true
    }
  });

  if (!assignment) {
    return undefined;
  }

  if (userId) {
    return verifyAssignmentStatus(assignment, userId)
  }

  return assignment;
}