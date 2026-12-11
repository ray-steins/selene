'use server';

import { Prisma } from "@/generated/prisma/client";
import { DatabaseAction } from "@/types/Database";
import { ClassGetSchema, UserClassGetSchema } from "@/lib/schemas/class/ClassShema";
import z from "zod";
import { cache } from "react";
import { captureException } from "@sentry/nextjs";
import { ExpectedError } from "@/lib/errors";
import { ClassExtended, getCachedClass, getCachedClasses, getCachedUserClasses, UserClasses } from '../cache/class/class'
import { getCurrentUser } from "@/data/user";

type ClassGetPayload = (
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

export const getClasses = cache(
  async <T extends Prisma.ClassSelect = { id: true, shortId: true, name: true }>(
    select: T = { id: true, shortId: true, name: true } as T
  ): DatabaseAction<Prisma.ClassGetPayload<{ select: T }>[]> => {
    try {
      const result = await getCachedClasses(select);

      return {
        success: true,
        data: result,
        message: 'Classes fetched'
      }
    } catch (error) {
      if (error instanceof ExpectedError) {
        return {
          success: false,
          message: error.message
        }
      }

      captureException(error, {
        tags: { action: 'getClasses' }
      });

      return {
        success: false,
        message: 'An unexpected error occurred'
      }
    }
  }
);

export const getClass = cache(async (payload: ClassGetPayload): DatabaseAction<ClassExtended | null, typeof ClassGetSchema> => {
  const parsed = await ClassGetSchema.safeParseAsync(payload);
  if (!parsed.success) return {
    success: false,
    message: "Couldn't fetch class",
    errors: z.treeifyError(parsed.error)
  }

  const { id, shortId, userId } = parsed.data;

  try {
    const result = await getCachedClass(id, shortId, userId);

    return {
      success: true,
      data: result,
      message: 'Class fetched'
    }
  } catch (error) {
    if (error instanceof ExpectedError) {
      return {
        success: false,
        message: error.message
      }
    }

    captureException(error, {
      tags: { action: 'getClass' },
      extra: { classId: id, userId }
    });

    return {
      success: false,
      message: 'An unexpected error occurred',
    }
  }
});

export const getUserClasses = cache(async (payload: { userId?: string }): DatabaseAction<UserClasses, typeof UserClassGetSchema> => {
  const parsed = await UserClassGetSchema.safeParseAsync(payload);
  if (!parsed.success) return {
    success: false,
    message: "Couldn't fetch user's classes",
    errors: z.treeifyError(parsed.error)
  }

  let { userId } = parsed.data;

  try {
    if (!userId) {
      const currentUser = await getCurrentUser();
      if (!currentUser) throw new ExpectedError('No sessioned user');
      userId = currentUser.id;
    }

    const result = await getCachedUserClasses(userId);
    const updated = result.map(userClass => {
      const updatedAssignments = userClass.assignments.flatMap(assignment => ({
        ...assignment,
        submissionDate: new Date(assignment.submissionDate),
        announcedAt: new Date(assignment.announcedAt)
      }));

      return {...userClass, assignments: updatedAssignments}
    });

    return {
      success: true,
      data: updated,
      message: "User's classes fetched"
    }
  } catch (error) {
    if (error instanceof ExpectedError) {
      return {
        success: false,
        message: error.message
      }
    }

    captureException(error, {
      tags: { action: 'getUserClasses' },
      extra: { userId }
    });

    return {
      success: false,
      message: 'An unexpected error occurred'
    }
  }
});