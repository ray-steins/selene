import z from "zod";
import { ResourceIdOrShortSchema, ResourceIdSchema, ResourceNameSchema } from "../GlobalSchema";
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

export const AssignmentDeleteSchema = ResourceIdOrShortSchema;
export const AssignmentEditShema = AssignmentCreateSchema.partial();

export const AssignmentGetSchema = ResourceIdOrShortSchema.extend({
  userId: ResourceIdSchema.optional()
});

export const UserAssignmentsGetSchema = z.object({
  userId: ResourceIdSchema,
  sort: z.enum(['asc', 'desc']).optional()
})