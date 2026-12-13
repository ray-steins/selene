'use server';

import { ExpectedError } from "@/lib/errors";
import { prisma } from "@/lib/prisma";
import { ClassRoleCreateSchema } from "@/lib/schemas/class/ClassRoleSchema";
import { generateShortId } from "@/lib/utils/stringUtils";
import { DatabaseAction } from "@/types/Database";
import { revalidatePath } from "next/cache";
import z from "zod";

export async function createClassRole(payload: {
  classId: string,
  name: string,
  permissions: string[]  
}): DatabaseAction<{}, typeof ClassRoleCreateSchema> {
  const parsed = await ClassRoleCreateSchema.safeParseAsync(payload);
  if (!parsed.success) return {
    success: false,
    message: "Couldn't create role",
    errors: z.treeifyError(parsed.error)
  }

  const { classId, name, permissions } = parsed.data;
  const shortId = generateShortId();

  try {
    await prisma.classRole.upsert({
      where: { name_classId: { name, classId } },
      update: {},
      create: {
        shortId,
        name,
        classId,
        permissions: { connect: permissions.map(name => ({ name })) }
      }
    });

    revalidatePath('/dashboard', 'layout');

    return {
      success: true,
      data: {},
      message: 'Role created'
    }
  } catch (error) {
    if (error instanceof ExpectedError) return {
      success: false,
      message: error.message
    }

    return {
      success: false,
      message: 'An unexpected error occurred.'
    };
  }
}