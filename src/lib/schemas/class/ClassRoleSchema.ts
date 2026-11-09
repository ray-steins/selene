import { CLASS_ROLE_ERROR_MESSAGES } from "@/lib/errors/class/role/errorMessages";
import { CLASS_ROLE_REQUIREMENTS } from "@/lib/errors/class/role/requirements";
import z from "zod";
import { ResourceIdSchema } from "../GlobalSchema";

const requirements = CLASS_ROLE_REQUIREMENTS;
const messages = CLASS_ROLE_ERROR_MESSAGES;

export const ClassRoleCreateSchema = z.object({
  name: z.string().trim()
    .min(requirements.name.minLength, {
      error: messages.name.improperLength.error
    })
    .max(requirements.name.maxLength, {
      error: messages.name.improperLength.error
    }),
  classId: ResourceIdSchema,
  permissions: z.array(z.string())
});