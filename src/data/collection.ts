'use server';

import { ClassCollection } from "@/generated/prisma";
import { prisma } from "@/lib/prisma";
import { ClassCollectionGetSchema } from "@/lib/schemas/class/ClassCollectionSchema";
import { DatabaseAction } from "@/types/Database";

type GetCollectionPayload = (
  {
    id: string,
    slug?: never,
    path?: never
  } | {
    slug: string,
    id?: never,
    path?: never
  } | {
    path: string,
    id?: never,
    slug?: never
  }
);

export async function getCollections(): DatabaseAction<ClassCollection[]> {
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

export async function getCollection(payload: GetCollectionPayload): DatabaseAction<ClassCollection | null> {
  const parsed = await ClassCollectionGetSchema.safeParseAsync(payload);
  if (!parsed.success) return {
    success: false,
    message: "Couldn't fetch collection"
  }

  const { id, shortId, path } = parsed.data;
  const slug = 'PLACEHOLDER FIX LATER';

  try {
    const result = await prisma.classCollection.findUnique({
      where: {
        ...(id ? { id } : shortId ? { slug } : { path })
      }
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