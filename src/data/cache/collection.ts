import { Prisma } from "@/generated/prisma/client";
import { ExpectedError } from "@/lib/errors";
import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

export const getCachedCollections = unstable_cache(
  async <T extends Prisma.ClassCollectionSelect = { id: true, shortId: true, name: true }>(
    select: T = { id: true, shortId: true, name: true } as T
  ): Promise<Prisma.ClassCollectionGetPayload<{ select: T }>[]> => {
    return await prisma.classCollection.findMany({ select });
  },
  ['classes'],
  { revalidate: 60, tags: ['classes'] }
);

export const getCachedCollection = unstable_cache(
  async (id?: string, shortId?: string, path?: string) => {
    if (!id && !shortId && !path) throw new ExpectedError('No arguments given');

    const result = await prisma.classCollection.findUnique({
      where: { id, shortId, path }
    });
    if (!result) throw new ExpectedError('Collection not found');

    return result;
  },
  ['collection'],
  { revalidate: 60, tags: ['collection'] }
)

export const getCachedUserCollections = unstable_cache(
  async (userId: string) => {
    const result = await prisma.user.findUnique({
      where: { id: userId },
      select: { classCollections: true }
    });
    if (result === null) throw new ExpectedError('User not found');
    
    return result.classCollections;
  },
  ['user-collection'],
  { revalidate: 60, tags: ['user-collection'] }
)