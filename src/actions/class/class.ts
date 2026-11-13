'use server';

import { getClasses } from "@/data/class/class";
import { getCurrentUser } from "@/data/user";
import { Prisma } from "@/generated/prisma";
import { ExpectedError } from "@/lib/errors";
import { prisma } from "@/lib/prisma"
import { ClassAddUserSchema, ClassCreateSchema, ClassDeleteSchema, ClassRemoveUserSchema, ClassUpdateSchema } from "@/lib/schemas/class/ClassShema";
import { neutralizeString } from "@/lib/utils/stringUtils";
import { DatabaseAction } from "@/types/Database";
import { captureException } from "@sentry/nextjs";
import { revalidatePath } from "next/cache";
import z from "zod";

export async function createClass(payload: {
  name?: string,
  userId?: string
}): DatabaseAction<{ id: string, name: string, slug: string }, typeof ClassCreateSchema> {
  const currentUser = await getCurrentUser();
  const res = await getClasses();
  if (!res.data) throw new ExpectedError('Classes are undefined');

  const placeholderName = payload.name ?? `New Class ${res.data.length >= 1 ? res.data.length : ''}`;
  const placeholderUserId = currentUser?.id ?? payload.userId;

  const parsed = await ClassCreateSchema.safeParseAsync({
    name: placeholderName,
    userId: placeholderUserId
  });

  if (!parsed.success) return { 
    success: false,
    message: "Couldn't create class",
    errors: z.treeifyError(parsed.error) 
  }

  const { name, userId } = parsed.data;
  const slug = neutralizeString(name);

  try {
    const result = await prisma.class.create({
      data: {
        slug, 
        name,
        ...(userId && { users: { connect: { id: userId } } }),
      },
    });

    revalidatePath('/dashboard', 'layout');

    return {
      success: true,
      message: 'Class created',
      data: result
    }
  } catch (error) {
    if (error instanceof ExpectedError) return {
      success: false,
      message: error.message
    }

    captureException(error, {
      tags: { action: 'createClass' },
      extra: { name }
    });

    return {
      success: false,
      message: 'An unexpected error occurred.'
    };
  }
}

export async function deleteClass(payload: {
  id: string
}): DatabaseAction<{}, typeof ClassDeleteSchema> {
  const parsed = await ClassDeleteSchema.safeParseAsync(payload);
  if (!parsed.success) return {
    success: false,
    message: "Couldn't delete class",
    errors: z.treeifyError(parsed.error)
  }

  const { id } = parsed.data;

  try {
    await prisma.class.delete({
      where: { id }
    });

    revalidatePath('/dashboard', 'layout');

    return {
      success: true,
      data: {},
      message: 'Class deleted'
    }
  } catch (error) {
    if (error instanceof ExpectedError) return {
      success: false,
      message: error.message
    }

    captureException(error, {
      tags: { action: 'deleteClass' },
      extra: { id }
    });

    return {
      success: false,
      message: 'An unexpected error occurred.'
    };
  }
}

export async function updateClassName(payload: {
  id: string,
  name: string
}) {
  const parsed = await ClassUpdateSchema.safeParseAsync(payload);
  if (!parsed.success) return {
    success: false,
    message: "Couldn't update class",
    errors: z.treeifyError(parsed.error)
  }

  const { id, name } = parsed.data;
  const newSlug = neutralizeString(name);

  try {
    await prisma.class.update({
      where: { id },
      data: { name, slug: newSlug }
    });

    revalidatePath('/dashboard', 'layout');
  } catch (error) {
    if (error instanceof ExpectedError) return {
      success: false,
      message: error.message
    }

    captureException(error, {
      tags: { action: 'updateClassName' },
      extra: { id, requestedName: name }
    });

    return {
      success: false,
      message: 'An unexpected error occurred.'
    };
  }
}

export async function addUserToClass(payload: {
  id: string,
  userId: string
}) {
  const parsed = await ClassAddUserSchema.safeParseAsync(payload);
  if (!parsed.success) return {
    success: false,
    message: 'Failed to add user to class',
    error: z.treeifyError(parsed.error)
  }
  
  const { id, userId } = parsed.data;

  try {
    await prisma.class.update({ where: { id },
      data: {
        users: {
          connect: { id: userId }
        }
      }
    });

    revalidatePath('/dashboard', 'layout');

    return {
      success: true,
      message: 'Class updated'
    }
  } catch (error) {
    if (error instanceof ExpectedError) return {
      success: false,
      message: error.message
    }

    captureException(error, {
      tags: { action: 'addUserToClass' },
      extra: { classId: id, userId }
    });

    return {
      success: false,
      message: 'An unexpected error occurred.'
    };
  }
}

export async function removeUserFromClass(payload: {
  id: string,
  userId: string, 
}
): DatabaseAction<{}, typeof ClassRemoveUserSchema> {
  const parsed = await ClassRemoveUserSchema.safeParseAsync(payload);
  if (!parsed.success) {
    return { 
      success: false,
      message: "Couldn't remove user from class",
      errors: z.treeifyError(parsed.error) 
    }
  }

  const { userId, id } = parsed.data;
  
  try {
    await prisma.user.update({ where: { id: userId },
      data: {
        classes: {
          disconnect: { id }
        }
      }
    });

    revalidatePath('/dashboard', 'layout');

    return { 
      success: true, 
      message: 'User removed from class', 
      data: {} 
    }
  } catch (error) {
    if (error instanceof ExpectedError) return {
      success: false,
      message: error.message
    }
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      return {
        success: false,
        message: 'User or class not found.'
      };
    };

    captureException(error, {
      tags: { action: 'removeUserFromClass' },
      extra: { classId: id, userId }
    });    

    return {
      success: false,
      message: 'An unexpected error occurred.'
    };
  }
}