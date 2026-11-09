import z from "zod";
import { ASSIGNMENT_REQUIREMENTS } from "../errors/assignment/requirements";
import { ASSIGNMENT_ERROR_MESSAGES } from "../errors/assignment/errorMessages";
import { AssignmentTypes } from "../assignments";

const requirements = ASSIGNMENT_REQUIREMENTS;
const messages = ASSIGNMENT_ERROR_MESSAGES;

export const AssignmentCreateSchema = z.object({
  title: z
    .string()
    .min(requirements.title.minLength, {
      error: messages.title.improperLength.error
    })
    .max(requirements.title.maxLength, {
      error: messages.title.improperLength.error
    }),
  description: z
    .string()
    .max(requirements.description.maxLength, {
      error: messages.description.improperLength.error
    }),
  type: z.enum(AssignmentTypes).optional(),
  submissionDate: z.coerce.date(),
  announcedAt: z.coerce.date().optional(),
  totalScore: z.coerce.number().optional(),  
});