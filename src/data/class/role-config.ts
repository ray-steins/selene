import { Prisma } from "@/generated/prisma/client";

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
