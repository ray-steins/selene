import { prisma } from "@/lib/prisma";
import { Assignment, Prisma } from "@/generated/prisma/client";
import { AssignmentGetSchema, UserAssignmentsGetSchema } from "@/lib/schemas/assignment/AssignmentSchema";
import { DatabaseAction } from "@/types/Database";
import z from "zod";
import { cache } from "react";
import { captureException } from "@sentry/nextjs";
import { getCachedAssignment, getCachedAssignments, getCachedUserAssignments } from "./cache/assignment";
import { ExpectedError } from "@/lib/errors";
import { UserClasses } from "./cache/class/class";

export const assignmentExtension = {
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

export const getAssignments = cache(async (): DatabaseAction<Assignment[]> => {
  try {
    const result = await getCachedAssignments();

    return {
      success: true,
      data: result,
      message: 'Assignments fetched'
    }
  } catch (error) {
    captureException(error, {
      tags: { action: 'getAssignments' }
    });

    return {
      success: false,
      message: 'An unexpected error occurred'
    }
  }
});

export const getAssignment = cache(async (payload: AssignmentGetSinglePayload): DatabaseAction<AssignmentExtended | null, typeof AssignmentGetSchema> => {
  const parsed = await AssignmentGetSchema.safeParseAsync(payload);
  if (!parsed.success) return {
    success: false,
    message: "Couldn't fetch assignment",
    errors: z.treeifyError(parsed.error)
  };

  const { id, shortId, userId } = parsed.data;

  try {
    const result = await getCachedAssignment(id, shortId, userId);
    if (result === null) return {
      success: false,
      data: null,
      message: 'Assignment not found'
    };
    
    const updated: AssignmentExtended = {
      ...result,
      submissionDate: new Date(result.submissionDate),
      announcedAt: new Date(result.announcedAt)
    }

    return {
      success: true,
      data: updated,
      message: 'Assignment fetched'
    }
  } catch (error) {
    if (error instanceof ExpectedError) {
      return {
        success: false,
        message: error.message
      }
    }

    captureException(error, {
      tags: { action: 'getAssignment' },
      extra: { shortId, userId }
    });

    return {
      success: false,
      message: 'An unexpected error occurred'
    }
  }
});

export const getUserAssignments = cache(
  async (payload: UserAssignmentGetPayload): DatabaseAction<UserClasses[0]['assignments'], typeof UserAssignmentsGetSchema> => {
    const parsed = await UserAssignmentsGetSchema.safeParseAsync(payload);
    if (!parsed.success) return {
      success: false,
      message: "Couldn't fetch user's assignments",
      errors: z.treeifyError(parsed.error)
    }

    const { userId, sort: parsedSort } = parsed.data;
    const sort = parsedSort ?? 'desc';

    try {
      const result = await getCachedUserAssignments(userId, sort);
      const updated = result.map(assignment => ({
        ...assignment,
        submissionDate: new Date(assignment.submissionDate),
        announcedAt: new Date(assignment.announcedAt)
      }));

      return {
        success: true,
        data: updated,
        message: "User's assignments fetched"
      }
    } catch (error) {
      if (error instanceof ExpectedError) {
        return {
          success: false,
          message: error.message
        }
      }

      captureException(error, {
        tags: { action: 'getUserAssignments' },
        extra: { userId }
      });

      return {
        success: false,
        message: 'An unexpected error occurred'
      }
    }
  },
)