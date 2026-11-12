import z from "zod";
import { ResourceIdSchema, ResourceNameSchema, ResourceSlugSchema } from "../GlobalSchema";
import { ASSIGNMENT_REQUIREMENTS } from "@/lib/errors/assignment/requirements";
import { ASSIGNMENT_ERROR_MESSAGES } from "@/lib/errors/assignment/errorMessages";
import { AssignmentTypes } from "@/lib/assignments";

const requirements = ASSIGNMENT_REQUIREMENTS;
const messages = ASSIGNMENT_ERROR_MESSAGES;

export const AssignmentCreateMainDataSchema = z.object({
  title: ResourceNameSchema,
  description: z.string()
    .max(requirements.description.maxLength, {
      error: messages.description.improperLength.error
    }),
  type: z.enum(AssignmentTypes).optional(),
  submissionDate: z.coerce.date(),
  announcedAt: z.coerce.date().optional(),
  totalScore: z.coerce.number().optional(),
});

export const AssignmentCreateSchema = z.object({
  main: AssignmentCreateMainDataSchema,
  classes: z.record(z.string(), z.object({ classId: ResourceIdSchema }))
});

export const AssignmentEditShema = AssignmentCreateSchema.partial();

export const AssignmentGetSchema = z
  .object({
    id: ResourceIdSchema.optional(),
    shortId: ResourceSlugSchema.optional(),
    userId: ResourceIdSchema.optional()
  })
  .refine(({ id, shortId }) => (id !== undefined) !== (shortId !== undefined), {
    error: 'Either id or shortId can only be present'
  });

export const UserAssignmentsGetSchema = z.object({
  userId: ResourceIdSchema,
  sort: z.enum(['asc', 'desc']).optional()
})