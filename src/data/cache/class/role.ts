import { classArgs, CompactClassRoles } from "@/data/class/role";
import { ExpectedError } from "@/lib/errors";
import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

export const getCachedClassRoles = unstable_cache(
  async (id?: string, slug?: string): Promise<CompactClassRoles> => {
    if (!id && !slug) throw new Error('No given data');

    const result = await prisma.class.findUnique({
      where: id ? { id } : { slug },
      ...classArgs
    });

    if (result === null) throw new ExpectedError('Class not found');

    return result.classRoles;
  },
  ['class-roles'],
  { revalidate: 60, tags: ['class-roles'] }
)