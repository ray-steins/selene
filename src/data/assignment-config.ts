import { Prisma } from "@/generated/prisma/client";

export const assignmentExtension = {
  include: {
    classes: {
      include: {
        users: {
          select: { id: true, completedAssignments: true },
        },
      },
    },
  },
} satisfies Prisma.AssignmentDefaultArgs;
