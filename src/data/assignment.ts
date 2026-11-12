import { prisma } from "@/lib/prisma";
import { Assignment, Prisma } from "@/generated/prisma/client";
import { verifyAssignmentStatus } from "@/lib/assignments";
import { AssignmentGetSchema, UserAssignmentsGetSchema } from "@/lib/schemas/assignment/AssignmentSchema";
import { DatabaseAction } from "@/types/Database";
import z from "zod";
import { getUserClasses, UserClasses } from "./class";

type AssignmentGetSinglePayload = (
  {
    id: string,
    shortId?: never
  } | {
    shortId: string,
    id?: never
  }
) & {
  userId?: string
};

type UserAssignmentGetPayload = {
  userId?: string,
  sort?: 'asc' | 'desc'
}

const assignmentExtension = {
  include: {
    classes: {
      include: {
        users: {
          select: { id: true, completedAssignments: true },
        },
      },
    },
  },
} satisfies Prisma.AssignmentDefaultArgs;

/**
 * The extended data are as follows:
 * - Classes (includes users)
 */
export type AssignmentExtended = Prisma.AssignmentGetPayload<typeof assignmentExtension>;

export async function getAssignments(): DatabaseAction<Assignment[]> {
  try {
    const result = await prisma.assignment.findMany();

    return {
      success: true,
      data: result,
      message: 'Assignments fetched'
    }
  } catch (error) {
    return {
      success: false,
      message: 'An unexpected error occurred'
    }
  }
}

export async function getAssignment(payload: AssignmentGetSinglePayload): DatabaseAction<AssignmentExtended | null, typeof AssignmentGetSchema> {
  const parsed = await AssignmentGetSchema.safeParseAsync(payload);
  if (!parsed.success) return {
    success: false,
    message: "Couldn't fetch assignment",
    errors: z.treeifyError(parsed.error)
  };

  const { id, shortId, userId } = parsed.data;

  try {
    const result = await prisma.assignment.findUnique({
      where: id ? { id } : { shortId },
      ...assignmentExtension 
    });

    if (!result) return {
      success: false,
      data: null,
      message: "Assignment doesn't exist"
    }

    if (userId) {
      const users = result.classes.flatMap(v => v.users);
      const user = users.find(v => v.id === userId);
      
      if (!user) return {
        success: false,
        message: "User doesn't exist"
      };

      const completedAssignmentSlugs = new Set(user.completedAssignments.map(assignment => assignment.shortId));
      const updatedStatus = verifyAssignmentStatus(result, completedAssignmentSlugs);

      return {
        success: true,
        data: updatedStatus,
        message: 'Assignment fetched'
      }
    }

    return {
      success: true,
      data: result,
      message: 'Assignment fetched'
    }
  } catch (error) {
    return {
      success: false,
      message: 'An unexpected error occurred'
    }
  }
}

export async function getUserAssignments(payload: UserAssignmentGetPayload): DatabaseAction<UserClasses[0]['assignments'] | null, typeof UserAssignmentsGetSchema> {
  const parsed = await UserAssignmentsGetSchema.safeParseAsync(payload);
  if (!parsed.success) return {
    success: false,
    message: "Couldn't fetch user's assignments"
  }

  const { userId, sort: parsedSort } = parsed.data;
  const sort = parsedSort ?? 'desc';

  try {
    const userClasses = await getUserClasses({ userId });
    if (!userClasses.success) return {
      success: false,
      message: userClasses.message,
      errors: userClasses.errors
    };

    const classesData = userClasses.data;
    if (!classesData) return {
      success: false,
      message: "User doesn't have any classes"
    }

    const assignments = classesData.flatMap(({ assignments }) => assignments);
    const sorted = assignments.toSorted((a, b) =>
      sort === 'asc'
        ? a.submissionDate.getTime() - b.submissionDate.getTime()
        : b.submissionDate.getTime() - a.submissionDate.getTime()
    );

    return {
      success: true,
      data: sorted,
      message: "User's assignments fetched"
    }
  } catch (error) {
    return {
      success: false,
      message: 'An unexpected error occurred'
    }
  }
}