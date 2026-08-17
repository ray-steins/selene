import z from "zod";
import { ASSIGNMENT_REQUIREMENTS } from "../errors/assignment/requirements";
import { ASSIGNMENT_ERROR_MESSAGES } from "../errors/assignment/errorMessages";

const assignmentTitleReq = ASSIGNMENT_REQUIREMENTS.title;
const assignmentDescriptionReq = ASSIGNMENT_REQUIREMENTS.description;

const assignmentTitleErr = ASSIGNMENT_ERROR_MESSAGES.title;
const assignmentDescriptionErr = ASSIGNMENT_ERROR_MESSAGES.description;

export const AssignmentSchema = z.object({
  title: z
    .string()
    .min(assignmentTitleReq.minLength, {
      error: assignmentTitleErr.improperLength.error
    })
    .max(assignmentTitleReq.maxLength, {
      error: assignmentTitleErr.improperLength.error
    }),
  description: z
    .string()
    .max(assignmentDescriptionReq.maxLength, {
      error: assignmentDescriptionErr.improperLength.error
    }),
  submissionDate: z.string(),
  totalScore: z.string().optional(),
});