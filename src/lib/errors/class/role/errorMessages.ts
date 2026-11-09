import { ErrorGroup } from "@/types/FieldErrors";
import { CLASS_ROLE_REQUIREMENTS } from "./requirements";

export const CLASS_ROLE_ERROR_MESSAGES = {
  name: {
    improperLength: {
      error: `NAME_IMPROPER_LENGTH`,
      message: `Role name must be ${CLASS_ROLE_REQUIREMENTS.name.minLength} - ${CLASS_ROLE_REQUIREMENTS.name.maxLength} characters long`
    }
  },
  invalidChar: {
    error: `NAME_INVALID_CHAR`,
    message: 'Role name can only contain letters, numbers, spaces, hyphens (-), and underscores (_).'
  }  
} as const satisfies ErrorGroup