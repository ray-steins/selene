'use server';

import { APP_CONFIGS } from "@/constants/app";
import { Prisma } from "@/generated/prisma";
import { prisma } from "@/lib/prisma";
import { AssignmentCreateSchema } from "@/lib/schemas/assignment/AssignmentSchema";
import { neutralizeString } from "@/lib/utils/stringUtils";
import { DatabaseAction } from "@/types/Database";
import { customAlphabet } from "nanoid";
import z from "zod";

import { captureException } from "@sentry/nextjs";

export async function createAssignment(payload: {
  main: {
    title: string,
    submissionDate: string,
    description: string,
    type: string,
    totalScore: string,
  },
  classes: Record<string, {
    classId: string
  }>
}): DatabaseAction<{}, typeof AssignmentCreateSchema> {
  const parsed = await AssignmentCreateSchema.safeParseAsync(payload);
  if (!parsed.success) return {
    success: false,
    message: "Couldn't create assignment",
    errors: z.treeifyError(parsed.error)
  }

  const { main, classes } = parsed.data;
  const classIdArray = [...new Set(
    Object.values(classes).map(v => v.classId)
  )];

  const generateId = customAlphabet(
    APP_CONFIGS.nanoid.CHARS,
    APP_CONFIGS.nanoid.LENGTH
  );

  const id = generateId();
  const slug = neutralizeString(main.title);

  const shortId = `${slug}-${id}`;
  const submissionDate = new Date(main.submissionDate);
  const totalScore = main.totalScore !== undefined && main.totalScore !== null
    ? Number(main.totalScore)
    : null;     

  try {
    const result = await prisma.$transaction(async (tx) => {
      const assignmentInClasses = await tx.assignment.findFirst({
        where: {
          shortId,
          classes: {some: {id: { in: classIdArray }}}
        },
        select: { 
          classes: {select: { id: true, name: true }}
        }
      });
      if (assignmentInClasses) {
        const parsedClasses = assignmentInClasses.classes
          .filter(({ id }) => classIdArray.includes(id))
          .map(({ name }) => name);

        return {
          success: false as const,
          message: `Assignment is already in ${parsedClasses.length === 1 ? 'class' : 'classes'}: ${parsedClasses.join(', ')}`
        }
      }

      await tx.assignment.create({
        data: {
          ...main,
          shortId,
          submissionDate,
          totalScore,
          announcedAt: main.announcedAt ? new Date(main.announcedAt) : undefined,
          classes: {
            connect: classIdArray.map(id => ({ id }))
          }
        }
      });

      return {
        success: true as const,
        message: 'Assignment created',
        data: {}
      }
    });
    
    return result;
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') return {
      success: false,
      message: 'Assignment already exists'
    }

    captureException(error, {
      tags: { action: 'createAssignment' },
      extra: {
        shortId,
        classIds: classIdArray,
        title: main.title,
        assignmentType: main.type,
        hasTotalScore: totalScore !== null,
      },
    });

    return {
      success: false,
      message: 'An unexpected error occurred'
    };
  }
}