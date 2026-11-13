'use server';

import { CollectionType } from "@/generated/prisma";
import { ExpectedError } from "@/lib/errors";
import { prisma } from "@/lib/prisma";
import { ClassCollectionCreateSchema } from "@/lib/schemas/class/ClassCollectionSchema";
import { neutralizeString } from "@/lib/utils/stringUtils";
import { DatabaseAction } from "@/types/Database";
import z from "zod";

export async function addClassCollection(payload: {
  name: string,
  type: CollectionType,
  path: string
}): DatabaseAction<{}, typeof ClassCollectionCreateSchema> {
  const parsed = await ClassCollectionCreateSchema.safeParseAsync(payload);
  if (!parsed.success) return {
    success: false,
    message: "Couldn't create collection",
    errors: z.treeifyError(parsed.error)
  };

  const { name, type, path: parsedPath } = parsed.data;

  try {
    const slug = neutralizeString(name);

    const fallbackPath = parsedPath ?? '/';
    const path = `${fallbackPath}/${slug}`

    await prisma.classCollection.create({
      data: {
        name,
        slug,
        type,
        path
      }
    });

    return {
      success: true,
      data: {},
      message: 'Collection created'
    }
  } catch (error) {
    if (error instanceof ExpectedError) return {
      success: false,
      message: error.message
    }

    return {
      success: false,
      message: 'An unexpected error occurred'
    }
  }
}