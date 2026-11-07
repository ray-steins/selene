import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { Prisma } from "@/generated/prisma/client";
import { verifyAssignmentStatus } from "./assignments";

export type UserClasses = Awaited<ReturnType<typeof getUserClasses>>

export async function getUserClasses(userId: string) {
  const args = {
    where: { id: userId },
    select: {
      classes: {
        include: {
          assignments: {
            orderBy: { submissionDate: 'asc' },
            include: { classes: true },
          },
        }
      },
      completedAssignments: {
        select: { slug: true }
      }
    },
  } satisfies Prisma.UserFindUniqueArgs;

  const result = await prisma.user.findUnique({
    ...args,
  });
  if (!result) return null;

  const completedAssignmentSlugs = new Set(result.completedAssignments.map(({ slug }) => slug));

  return Promise.all(result.classes.map(async (data) => ({
    ...data,
    assignments: data.assignments.map((assignment) => verifyAssignmentStatus(assignment, completedAssignmentSlugs))
  })));
}

export async function getUserAssignments(userId: string, sort: 'asc' | 'desc' = 'desc') {
  const userClasses = await getUserClasses(userId);
  if (!userClasses) return null;

  const assignments = userClasses.flatMap(({ assignments }) => assignments);
  return assignments.toSorted((a, b) =>
    sort === 'asc'
      ? a.submissionDate.getTime() - b.submissionDate.getTime()
      : b.submissionDate.getTime() - a.submissionDate.getTime()
  );
}

export async function getCurrentUserFromServer() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return session?.user ?? null;
}