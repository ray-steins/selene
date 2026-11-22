import { Prisma } from "@/generated/prisma";
import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";
import { getCurrentUser } from "@/data/user";
import { ExpectedError } from "@/lib/errors";
import { verifyAssignmentStatus } from "@/lib/assignments";

/**
 * The extended data are as follows:
 * - Users
 * - Assignments
 */
export type ClassExtended = NonNullable<Awaited<ReturnType<typeof getClassDetails>>>;
export type UserClasses = NonNullable<Awaited<ReturnType<typeof getUserClassDetails>>>['classes'];

async function getClassDetails(id?: string, shortId?: string, userId?: string) {
  return await prisma.class.findUnique({
    where: id ? { id } : { shortId }, 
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
            select: { shortId: true }
          }
        }
      }
    }     
  })
}

async function getUserClassDetails(userId: string) {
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
        select: { shortId: true }
      }
    },
  } satisfies Prisma.UserFindUniqueArgs;  

  return await prisma.user.findUnique({ ...args })
}

export const getCachedClasses = unstable_cache(
  async <T extends Prisma.ClassSelect = { id: true, shortId: true, name: true }>(
    select: T = { id: true, shortId: true, name: true } as T
  ): Promise<Prisma.ClassGetPayload<{ select: T }>[]> => {
    return await prisma.class.findMany({ select });
  },
  ['classes'],
  { revalidate: 60, tags: ['classes'] }
);

export const getCachedClass = unstable_cache(
  async (id?: string, slug?: string, userId?: string) => {
    const result = await getClassDetails(id, slug, userId);
    if (!result) return null;

    if (userId) {
      const user = result.users.find(v => v.id === userId);
      if (!user) throw new ExpectedError('User not found');

      const completedAssignmentSlugs = new Set(user.completedAssignments.map(assignment => assignment.shortId));

      console.log(result)

      const statusVerified = result.assignments ?? [].map(async (v) => verifyAssignmentStatus(v, completedAssignmentSlugs));

      const updatedAssignments = statusVerified.map(assignment => ({
        ...assignment,
        announcedAt: new Date(assignment.announcedAt),
        submissionDate: new Date(assignment.submissionDate)
      }))

      return { ...result, assignments: updatedAssignments };
    }

    return result;
  },
  ['class'],
  { revalidate: 60, tags: ['class'] }
);

export const getCachedUserClasses = unstable_cache(
  async (userId?: string) => {
    let id = userId;

    if (!id) {
      const currentUser = await getCurrentUser();
      if (!currentUser) throw new ExpectedError('No sessioned user');

      id = currentUser.id
    }
    
    const result = await getUserClassDetails(id);
    if (result === null) throw new ExpectedError('User not found');

    const completedAssignmentSlugs = new Set(result.completedAssignments.map(({ shortId }) => shortId));
    const updatedClasses = await Promise.all(result.classes.map(async (data) => ({
      ...data,
      assignments: data.assignments.map((assignment) => verifyAssignmentStatus(assignment, completedAssignmentSlugs))
    })));    

    return updatedClasses;
  },
  ['user-classes'],
  { revalidate: 60, tags: ['user-classes'] }
);