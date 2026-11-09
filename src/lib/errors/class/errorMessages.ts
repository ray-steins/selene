import { ErrorGroup } from "@/types/FieldErrors";
import { CLASS_REQUIREMENTS } from "./requirements";

export const CLASS_ERROR_MESSAGES = {
  name: {
    improperLength: {
      error: `NAME_IMPROPER_LENGTH`,
      message: `Class name must be ${CLASS_REQUIREMENTS.name.minLength}-${CLASS_REQUIREMENTS.name.maxLength} characters long`
    },
    invalidChar: {
      error: `NAME_INVALID_CHAR`,
      message: 'Class name can only contain letters, numbers, spaces, hyphens (-), and underscores (_).'
    }
  }
} as const satisfies ErrorGroup