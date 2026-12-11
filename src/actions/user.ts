'use server'

import { getCurrentUser } from "@/data/user";
import { ExpectedError } from "@/lib/errors";
import { prisma } from "@/lib/prisma"
import { ResourceIdSchema } from "@/lib/schemas/GlobalSchema";
import { DatabaseAction } from "@/types/Database";
import { captureException } from "@sentry/nextjs";
import { revalidatePath, revalidateTag, updateTag } from "next/cache";
import z from "zod";

const MarkAssignmentSchema = z.object({
  id: ResourceIdSchema
}); 

export async function markCompleteAssignmentForUser(payload: { id: string }): DatabaseAction<{}, typeof MarkAssignmentSchema> {
  const parsed = await MarkAssignmentSchema.safeParseAsync(payload);
  if (!parsed.success) return {
    success: false,
    message: "Couldn't mark assignment",
    errors: z.treeifyError(parsed.error)
  }

  const sessionedUser = await getCurrentUser();
  if (!sessionedUser) return {
    success: false,
    message: 'No sessioned user'
  }  
  
  const { id } = parsed.data;
  const userId = sessionedUser.id;  

  try {

    await prisma.user.update({ where: { id: userId },
      data: {
        completedAssignments: {
          connect: { id }
        }
      }
    });

    revalidatePath('/dashboard', 'layout');

    return {
      success: true,
      data: {},
      message: 'Marked assignment'
    };
  } catch (error) {
    if (error instanceof ExpectedError) return {
      success: false,
      message: error.message
    }

    captureException(error, {
      tags: { action: 'markAssignment' },
      extra: { id, userId }
    });

    return {
      success: false,
      message: 'An unexpected error occurred.'
    };
  }
}

export async function unmarkCompleteAssignmentForUser(payload: { id: string }): DatabaseAction<{}, typeof MarkAssignmentSchema> {
  const parsed = await MarkAssignmentSchema.safeParseAsync(payload);
  if (!parsed.success) return {
    success: false,
    message: "Couldn't unmark assignment",
    errors: z.treeifyError(parsed.error)
  }

  const sessionedUser = await getCurrentUser();
  if (!sessionedUser) return {
    success: false,
    message: 'No sessioned user'
  }

  const { id } = parsed.data;
  const userId = sessionedUser.id;  

  try {
    await prisma.user.update({ where: { id: userId },
      data: {
        completedAssignments: {
          disconnect: { id }
        }
      }
    });

    revalidatePath('/dashboard', 'layout');

    return {
      success: true,
      data: {},
      message: 'Unmarked assignment'
    };    
  } catch (error) {
    if (error instanceof ExpectedError) return {
      success: false,
      message: error.message
    }

    captureException(error, {
      tags: { action: 'unmarkAssignment' },
      extra: { id, userId }
    });

    return {
      success: false,
      message: 'An unexpected error occurred.'
    };
  }
}