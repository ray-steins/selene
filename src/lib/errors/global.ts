import { APP_CONFIGS } from "@/constants/app";
import { ErrorGroup } from "@/types/FieldErrors";

export const GLOBAL_REQUIREMENTS = {
  name: {
    minLength: 3,
    maxLength: 128,
    pattern: /^(?=.*\p{L}|.*\p{N})[\p{L}\p{N}\s.,:_\-&'\/()]+$/u
  },
  shortId: {
    length: APP_CONFIGS.nanoid.LENGTH,
    pattern: /^[a-zA-Z0-9]+$/
  },
  path: {
    minLength: 1,
    pattern: /^[^<>:"|?*]+$/
  }
}

export const GLOBAL_ERROR_MESSAGES = {
  name: {
    improperLength: {
      error: `NAME_IMPROPER_LENGTH`,
      message: `Class name must be ${GLOBAL_REQUIREMENTS.name.minLength}-${GLOBAL_REQUIREMENTS.name.maxLength} characters long`
    },
    invalidChar: {
      error: `NAME_INVALID_CHAR`,
      message: 'Name contains invalid characters'
    }
  },
  shortId: {
    improperLength: {
      error: `SHORT_ID_IMPROPER_LEGNTH`,
      message: `Short ID must be ${GLOBAL_REQUIREMENTS.shortId.length} characters long`
    },
    invalidChar: {
      error: `SHORT_ID_INVALID_CHAR`,
      message: 'Short ID can only contain letters and characters'
    }    
  },
  path: {
    empty: {
      error: 'PATH_EMPTY',
      message: 'Path can not be empty'
    },
    invalidChar: {
      error: `PATH_INVALID_CHAR`,
      message: 'Path can only contain letters, numbers, hyphens (-), underscores (_), periods (.), and forward slashes (/).',
    }
  }
} as const satisfies ErrorGroup