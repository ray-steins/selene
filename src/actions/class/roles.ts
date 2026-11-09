'use server';

import { prisma } from "@/lib/prisma";
import { ClassRoleCreateSchema } from "@/lib/schemas/class/ClassRoleSchema";
import { DatabaseAction } from "@/types/Database";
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

  try {
    await prisma.classRole.upsert({
      where: { name_classId: { name, classId } },
      update: {},
      create: {
        name,
        classId,
        permissions: { connect: permissions.map(name => ({ name })) }
      }
    });

    return {
      success: true,
      data: {},
      message: 'Role created'
    }
  } catch (error) {
    return {
      success: false,
      message: 'An unexpected error occurred.'
    };
  }
}