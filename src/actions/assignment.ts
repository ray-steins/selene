'use server';

import { prisma } from "@/lib/prisma";
import { AssignmentCreateSchema } from "@/lib/schemas/assignment/AssignmentSchema";
import { neutralizeString } from "@/lib/utils/stringUtils";
import { DatabaseAction } from "@/types/Database";
import z from "zod";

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

  try {
    const result = await prisma.$transaction(async (tx) => {
      const assignmentInClasses = await tx.assignment.findFirst({
        where: {
          classes: {some: {id: { in: classIdArray }}}
        },
        select: { 
          classes: {select: { id: true, name: true }}
        }
      });
      if (assignmentInClasses) {
        const parsedClasses = assignmentInClasses.classes.map(({ id, name }, index) => {
          const parsedClassName = `${name}${(index + 1) !== assignmentInClasses.classes.length ? ', ' : ''}`
          return classIdArray.includes(id) ? parsedClassName : ''
        });

        return {
          success: false as const,
          message: `Assignment is already in class${parsedClasses.length >= 1 ? '' : 'es'}: ${parsedClasses.join('')}`
        }
      }

      const slug = neutralizeString(main.title);
      const submissionDate = new Date(main.submissionDate);
      const totalScore = main.totalScore !== undefined && main.totalScore !== null
        ? Number(main.totalScore)
        : null;      

      await tx.assignment.create({
        data: {
          ...main,
          slug,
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
    return {
      success: false,
      message: 'An unexpected error occurred'
    };
  }
}