import { unstable_cache } from "next/cache";
import { getUserClasses } from "../class/class";
import { prisma } from "@/lib/prisma";
import { verifyAssignmentStatus } from "@/lib/assignments";
import { ExpectedError } from "@/lib/errors";
import { assignmentExtension } from "../assignment-config";

export const getCachedAssignments = unstable_cache(
  async () => {
    return await prisma.assignment.findMany();
  },
  ['assignments'],
  { revalidate: 60, tags: ['assignments'] }
)

export const getCachedAssignment = unstable_cache(
  async (id?: string, shortId?: string, userId?: string) => {
    const result = await prisma.assignment.findUnique({
      where: id ? { id } : { shortId },
      ...assignmentExtension 
    });

    if (!result) throw new ExpectedError('Assignment not found');

    if (userId) {
      const users = result.classes.flatMap(v => v.users);
      const user = users.find(v => v.id === userId);
      
      if (!user) throw new ExpectedError('User not found');

      const completedAssignmentSlugs = new Set(user.completedAssignments.map(assignment => assignment.shortId));

      return verifyAssignmentStatus(result, completedAssignmentSlugs);;
    }

    return result;
  },
  ['assignment'],
  { revalidate: 60, tags: ['assignment'] }
);

export const getCachedUserAssignments = unstable_cache(
  async (userId: string, sort: string) => {
    const result = await getUserClasses({ userId });
    if (!result.success) throw new ExpectedError(result.message);
    if (!result.data) throw new ExpectedError(result.message);

    const assignments = result.data.flatMap(({ assignments }) => assignments);
    return assignments.toSorted((a, b) =>
      sort === 'asc'
        ? a.submissionDate.getTime() - b.submissionDate.getTime()
        : b.submissionDate.getTime() - a.submissionDate.getTime()
    );
  },
  ['user-assignments'],
  { revalidate: 60, tags: ['user-assignments'] }
)