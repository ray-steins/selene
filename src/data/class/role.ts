import { ExpectedError } from "@/lib/errors";
import { ClassRolesGetSchema } from "@/lib/schemas/class/ClassRoleSchema";
import { DatabaseAction } from "@/types/Database";
import { captureException } from "@sentry/nextjs";
import { cache } from "react";
import z from "zod";
import { Prisma } from "@/generated/prisma";
import { getCachedClassRoles } from "../cache/class/role";

type ClassRoleGetPayload = (
  {
    id: string,
    slug?: never
  } | {
    slug: string,
    id?: never
  }
)

export const classArgs = {
  select: {
    classRoles: {
      select: {
        id: true,
        name: true,
        users: {
          select: { name: true, id: true }
        },
        permissions: true
      }
    },
  }
} satisfies Prisma.ClassDefaultArgs;

export type CompactClassRoles = Prisma.ClassGetPayload<typeof classArgs>['classRoles'];

export const getClassRoles = cache(async (payload: ClassRoleGetPayload): DatabaseAction<CompactClassRoles, typeof ClassRolesGetSchema> => {
  const parsed = await ClassRolesGetSchema.safeParseAsync(payload);
  if (!parsed.success) return {
    success: false,
    message: "Couldn't fetch class roles",
    errors: z.treeifyError(parsed.error)
  }

  const { id, slug } = parsed.data;

  try {
    const res = await getCachedClassRoles(id, slug);

    return {
      success: true,
      data: res,
      message: 'Class roles fetched'
    }
  } catch (error) {
    if (error instanceof ExpectedError) return {
      success: false,
      message: error.message
    };

    captureException(error, {
      tags: { action: 'getClassRoles' },
      extra: { id, slug }
    });

    return {
      success: false,
      message: 'An unexpected error occurred'
    }
  }
});