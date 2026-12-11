import { APP_CONFIGS } from "@/constants/app";
import { customAlphabet } from "nanoid";

export function capitalize(str: string) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function titleCase(str: string) {
  if (!str) return '';

  return str
  .toLowerCase()
  .split(' ')
  .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
  .join(' ');
}

export function neutralizeString(str: string) {
  if (!str) return '';

  return str    
    .normalize('NFKC')
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}

export function convertCamel(str: string, mode?: 'caps' | 'dash'): string {
  if (!str) return '';
  const split = str.replace(/[A-Z]/g, (match) => ` ${match}`);

  if (!mode || mode === 'caps') return titleCase(split);
  if (mode === 'dash') return neutralizeString(split);
  return '';
}

export function intComma(str: string) {
  if (!str) return '';
  let arr = str.split('').reverse().filter(a => a !== ',');
  let i = -1

  for (const c of arr) {
    i ++;
    if (i !== 0 && i < arr.length - 1 && (i + 1) % 3 === 0) {
      arr[i] = ',' + arr[i] 
    }
  }

  return(arr.reverse().join(''));
}

export function flattenObject(obj: Record<string, any>, prefix?: string): Record<string, any> {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(acc, flattenObject(value, key));
    } else {
      acc[key] = value;
    }

    return acc;
  }, {} as Record<string, any>);
};

export function calculateString(expression: string): number {
  const parts = expression.trim().split(/\s+/);
  if (parts.length !== 3) {
    throw new Error('Invalid format. Use (x [ operator ] y)');
  }

  const [left, operator, right] = parts;
  const a = Number(left);
  const b = Number(right);

  const operations: Record<string, (x: number, y: number) => number> = {
    '+': (x, y) => x + y,
    '-': (x, y) => x - y,
    '*': (x, y) => x * y,
    '/': (x, y) => x / y,
  };

  const fn = operations[operator];
  if (!fn) {
    throw new Error(`Unsupported operator: ${operator}`);
  }

  return fn(a, b);
}

export function generateShortId() {
  const generateId = customAlphabet(
    APP_CONFIGS.nanoid.CHARS,
    APP_CONFIGS.nanoid.LENGTH
  );

  return generateId();
}