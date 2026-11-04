import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import { verifyAssignmentStatus } from "./assignments";

export async function getClasses<T extends Prisma.ClassSelect>(select?: T) {
  return await prisma.class.findMany({
    select: select ?? {
      name: true,
      slug: true
    }
  });
}

export async function getClassBySlug(slug: string, userId?: string) {
  const result = await prisma.class.findUnique({ 
    where: { slug }, 
    include: { 
      assignments: {
        include: {
          classes: true
        }
      },
      users: {
        where: userId ? { id: userId } : undefined,
        include: {
          completedAssignments: {
            select: { slug: true }
          }
        }
      }
    } 
  });

  if (!result) return null;

  if (userId) {
    const user = result.users.find(v => v.id === userId);
    if (!user) return;

    const completedAssignmentSlugs = new Set(user.completedAssignments.map(assignment => assignment.slug));

    const updatedAssignment = result.assignments ?? [].map(async (v) => verifyAssignmentStatus(v, completedAssignmentSlugs));

    return { ...result, assignments: updatedAssignment };
  }

  return result;
}