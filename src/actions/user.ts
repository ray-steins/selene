'use server'

import { getCurrentUserFromServer } from "@/data/user";
import { prisma } from "@/lib/prisma"
import { ResourceIdSchema } from "@/lib/schemas/GlobalSchema";
import { DatabaseAction } from "@/types/Database";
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
  
  const { id } = parsed.data;

  try {
    const sessionedUser = await getCurrentUserFromServer();
    if (!sessionedUser) return {
      success: false,
      message: 'No sessioned user'
    }

    const userId = sessionedUser.id;

    await prisma.user.update({ where: { id: userId },
      data: {
        completedAssignments: {
          connect: { id }
        }
      }
    });

    return {
      success: true,
      data: {},
      message: 'Marked assignment'
    };
  } catch (error) {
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
  
  const { id } = parsed.data;

  try {
    const sessionedUser = await getCurrentUserFromServer();
    if (!sessionedUser) return {
      success: false,
      message: 'No sessioned user'
    }

    const userId = sessionedUser.id;

    await prisma.user.update({ where: { id: userId },
      data: {
        completedAssignments: {
          disconnect: { id }
        }
      }
    });

    return {
      success: true,
      data: {},
      message: 'Unmarked assignment'
    };    
  } catch (error) {
    return {
      success: false,
      message: 'An unexpected error occurred.'
    };
  }
}