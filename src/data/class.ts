import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import { verifyAssignmentStatus } from "@/lib/assignments";
import { DatabaseAction } from "@/types/Database";
import { ClassGetSchema, UserClassGetSchema } from "@/lib/schemas/class/ClassShema";
import z from "zod";

type ClassGetPayload = (
  {
    id: string,
    slug?: never
  } | {
    slug: string,
    id?: never
  }
) & {
  userId?: string
};

/**
 * The extended data are as follows:
 * - Users
 * - Assignments
 */
export type ClassExtended = NonNullable<Awaited<ReturnType<typeof getClassDetails>>>;

export type UserClasses = NonNullable<Awaited<ReturnType<typeof getUserClassDetails>>>['classes'];

async function getClassDetails(id?: string, slug?: string, userId?: string) {
  return await prisma.class.findUnique({
    where: id ? { id } : { slug }, 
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

export async function getClasses<T extends Prisma.ClassSelect = {
  id: true,
  slug: true,
  name: true
}>(select?: T): Promise<Prisma.ClassGetPayload<{ select: T }>[]> {
  return await prisma.class.findMany({
    select: select ?? {
      name: true,
      slug: true
    } as T
  });
}

export async function getClass(payload: ClassGetPayload): DatabaseAction<ClassExtended | null, typeof ClassGetSchema> {
  const parsed = await ClassGetSchema.safeParseAsync(payload);
  if (!parsed.success) return {
    success: false,
    message: "Couldn't fetch class",
    errors: z.treeifyError(parsed.error)
  }

  const { id, slug, userId } = parsed.data;

  try {
    const result = await getClassDetails(id, slug, userId);

    if (!result) return {
      success: false,
      data: null,
      message: "Class doesn't exist"
    }

    if (userId) {
      const user = result.users.find(v => v.id === userId);
      if (!user) return {
        success: false,
        message: "User doesn't exist"
      }

      const completedAssignmentSlugs = new Set(user.completedAssignments.map(assignment => assignment.shortId));

      const updatedAssignment = result.assignments ?? [].map(async (v) => verifyAssignmentStatus(v, completedAssignmentSlugs));
      return {
        success: true,
        data: { ...result, assignments: updatedAssignment },
        message: 'Class fetched'
      }
    }

    return {
      success: true,
      data: result,
      message: 'Class fetched'
    }
  } catch (error) {
    return {
      success: false,
      message: 'An unexpected error occurred'
    }
  }
}

export async function getUserClasses(payload: { userId: string }): DatabaseAction<UserClasses | null, typeof UserClassGetSchema> {
  const parsed = await UserClassGetSchema.safeParseAsync(payload);
  if (!parsed.success) return {
    success: false,
    message: "Couldn't fetch user's classes"
  }

  const { userId } = parsed.data;

  try {
    const result = await getUserClassDetails(userId);
    
    if (!result) return {
      success: false,
      data: null,
      message: "User doesn't have any class"
    }

    const completedAssignmentSlugs = new Set(result.completedAssignments.map(({ shortId }) => shortId));
    const updatedClasses = await Promise.all(result.classes.map(async (data) => ({
      ...data,
      assignments: data.assignments.map((assignment) => verifyAssignmentStatus(assignment, completedAssignmentSlugs))
    })));

    return {
      success: true,
      data: updatedClasses,
      message: "User's classes fetched"
    }
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: 'An unexpected error occurred'
    }
  }
}