'use server';

import { ExpectedError } from "@/lib/errors";
import { ClassRolesGetSchema } from "@/lib/schemas/class/ClassRoleSchema";
import { DatabaseAction } from "@/types/Database";
import { captureException } from "@sentry/nextjs";
import { cache } from "react";
import z from "zod";
import { getCachedClassRoles } from "../cache/class/role";
import { CompactClassRoles } from "./role-config";

type ClassRoleGetPayload = (
  {
    id: string,
    shortId?: never
  } | {
    shortId: string,
    id?: never
  }
)

export const getClassRoles = cache(async (payload: ClassRoleGetPayload): DatabaseAction<CompactClassRoles, typeof ClassRolesGetSchema> => {
  const parsed = await ClassRolesGetSchema.safeParseAsync(payload);
  if (!parsed.success) return {
    success: false,
    message: "Couldn't fetch class roles",
    errors: z.treeifyError(parsed.error)
  }

  const { id, shortId } = parsed.data;

  try {
    const res = await getCachedClassRoles(id, shortId);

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
      extra: { id, shortId }
    });

    return {
      success: false,
      message: 'An unexpected error occurred'
    }
  }
});