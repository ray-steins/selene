import { prisma } from "@/lib/prisma";
import { AssignmentSchema } from "@/lib/schemas/WorksShema";
import { neutralizeString } from "@/lib/utils/stringUtils";
import { NextResponse } from "next/server";
import z from "zod";

export type AssignmentPayload = {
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
}

export async function POST(req: Request) {
  const body: AssignmentPayload = await req.json();
  const main = body.main;

  const parsed = await AssignmentSchema.safeParseAsync(main);

  if (!parsed.success) {
    return NextResponse.json(
      { errors: z.treeifyError(parsed.error) },
      { status: 400 }
    )
  }

  try {
    const data = parsed.data;
    const slug = neutralizeString(data.title);

    const existing = await prisma.assignment.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json(
        { message: 'An assignment with this exact title alraedy exists.' },
        { status: 400 }
      )
    }

    const classIds = [...new Set(
      Object.values(body.classes).map(({ classId }) => classId)
    )];

    const submissionDate = new Date(data.submissionDate);
    const totalScore = data.totalScore !== undefined && data.totalScore !== null
      ? Number(data.totalScore)
      : null;

    await prisma.assignment.create({
      data: {
        ...data,
        slug,
        submissionDate,
        totalScore,
        announcedAt: data.announcedAt ? new Date(data.announcedAt) : undefined,
        classes: {
          connect: classIds.map(id => ({ id }))
        }
      }
    });
    
    return NextResponse.json(
      { message: 'Sucessfuly added assignment.' },
      { status: 200 }
    )
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: 'Internal server error occured.' },
      { status: 500 }
    )
  }
}