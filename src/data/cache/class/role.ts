import { classArgs, CompactClassRoles } from "@/data/class/role-config";
import { ExpectedError } from "@/lib/errors";
import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

export const getCachedClassRoles = unstable_cache(
  async (id?: string, shortId?: string): Promise<CompactClassRoles> => {
    if (!id && !shortId) throw new Error('No given data');

    {/** TODO: Transition to shortId for class roles */}
    const result = await prisma.class.findUnique({
      where: id ? { id } : { shortId },
      ...classArgs
    });

    if (result === null) throw new ExpectedError('Class not found');

    return result.classRoles;
  },
  ['class-roles'],
  { revalidate: 60, tags: ['class-roles'] }
)