import { prisma } from "@/lib/prisma";
import { AssignmentEditShema } from "@/lib/schemas/assignment/AssignmentEditSchema";
import { AssignmentPayload } from "../route";
import { neutralizeString } from "@/lib/utils/stringUtils";
import { NextResponse } from "next/server";
import z from "zod";

type Context = {
  params: Promise<{ id: string }>;
};

export default async function POST(req: Request, context: Context) {
  const body: AssignmentPayload = await req.json();
  const main = body.main;

  const { id } = await context.params;

  const parsed = await AssignmentEditShema.safeParseAsync(main);

  if (!parsed.success) {
    return NextResponse.json(
      { errors: z.treeifyError(parsed.error) },
      { status: 400 }
    )
  }

  try {
    const data = parsed.data;
    const updatedSlug = data.title ? neutralizeString(data.title) : undefined;

    const submissionDate = data.submissionDate ? new Date(data.submissionDate) : undefined;
    const totalScore = data.totalScore !== undefined && data.totalScore !== null
      ? Number(data.totalScore)
      : null;    

    await prisma.assignment.update({ where: { id },
      data: {
        ...data,
        slug: updatedSlug,
        submissionDate,
        totalScore
      }
     });

    return NextResponse.json(
      { message: 'Assignment successfuly updated.' },
      { status: 204 }
    )
  } catch (error) {
    return NextResponse.json(
      { message: 'Internal server error occured.' },
      { status: 500 }
    )
  }
}

export async function DELETE(req: Request, context: Context) {
  const { id } = await context.params;

  try {
    await prisma.assignment.delete({ where: { id } });

    return NextResponse.json(
      { message: 'Assignment successfuly deleted.' },
      { status: 204 }
    )
  } catch (error) {
    return NextResponse.json(
      { message: 'Internal server error occured.' },
      { status: 500 }
    )
  }
}