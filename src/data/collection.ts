'use server';

import { ClassCollection } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { ClassCollectionGetSchema, UserClassCollectionGetSchema } from "@/lib/schemas/class/ClassCollectionSchema";
import { DatabaseAction } from "@/types/Database";
import z from "zod";
import { getCurrentUser } from "./user";
import { ExpectedError } from "@/lib/errors";
import { getCachedUserCollections } from "./cache/collection";
import { captureException } from "@sentry/nextjs";
import { cache } from "react";

type GetCollectionPayload = (
  {
    id: string,
    shortId?: never,
    path?: never
  } | {
    shortId: string,
    id?: never,
    path?: never
  } | {
    path: string,
    id?: never,
    shortId?: never
  }
);

export const getCollections = cache(
  async (): DatabaseAction<ClassCollection[]> => {
    try {
      const result = await prisma.classCollection.findMany();

      return {
        success: true,
        data: result,
        message: 'Collections fetched'
      }
    } catch (error) {
      return {
        success: false,
        message: 'An unexpected error occurred'
      }
    }
  }
)

export const getCollection = cache(
  async (payload: GetCollectionPayload): DatabaseAction<ClassCollection | null, typeof ClassCollectionGetSchema> => {
    const parsed = await ClassCollectionGetSchema.safeParseAsync(payload);
    if (!parsed.success) return {
      success: false,
      message: "Couldn't fetch collection",
      errors: z.treeifyError(parsed.error)
    }

    const { id, shortId, path } = parsed.data;

    try {
      const result = await prisma.classCollection.findUnique({
        where: { id, shortId, path }
      });

      return {
        success: true,
        data: result,
        message: 'Collection fetched'
      }
    } catch (error) {
      return {
        success: false,
        message: 'An unexpected error occurred'
      }
    }
  }
)

export const getUserCollections = cache(
  async (payload: { userId?: string }): DatabaseAction<ClassCollection[] | null, typeof UserClassCollectionGetSchema> => {
    const parsed = await UserClassCollectionGetSchema.safeParseAsync(payload);
    if (!parsed.success) return {
      success: false,
      message: "Couldn't fetch user collection",
      errors: z.treeifyError(parsed.error)
    }

    let { userId } = parsed.data;

    try {
      if (!userId) {
        const currentUser = await getCurrentUser();
        if (!currentUser) throw new ExpectedError('No sessioned user');
        userId = currentUser.id;
      }

      const result = await getCachedUserCollections(userId);

      return {
        success: true,
        data: result,
        message: "User's collections fetched"
      }
    } catch (error) {
      if (error instanceof ExpectedError) {
        return {
          success: false,
          message: error.message
        }
      }

      captureException(error, {
        tags: { action: 'getUserCollections' },
        extra: { userId }
      });

      return {
        success: false,
        message: 'An unexpected error occurred'
      }
    }
  }
)