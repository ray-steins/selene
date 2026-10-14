import { DropdownConfig } from "@/types/Dropdown";
import { neutralizeString } from "./stringUtils";

export function extractCheckboxes(
  config: DropdownConfig,
): Record<string, boolean> {
  const checkboxes: Record<string, boolean> = {};

  function traverse(obj: DropdownConfig) {
    for (const [_, item] of Object.entries(obj)) {
      if (item.type === 'checkbox') {
        const id = item.id ?? neutralizeString(item.value)

        checkboxes[id] = false;
      }

      if (item.items) {
        traverse(item.items as DropdownConfig);
      }
    }
  }

  traverse(config);
  return checkboxes;
}

export function extreactRadioGroups(
  config: DropdownConfig
): Record<string, string> {
  const radioGroups: Record<string, string> = {}

  function traverse(obj: DropdownConfig) {
    for (const [_, item] of Object.entries(obj)) {
      if (item.type === 'radio-group') {
        const firstItemId = Object.values(item.items)[0].id ?? neutralizeString(Object.values(item.items)[0].value); 

        radioGroups[item.id] = firstItemId;
      }

      if (item.items) {
        traverse(item.items as DropdownConfig);
      }
    }
  }

  traverse(config);
  return radioGroups
}


export function countTypes(
  obj: unknown,
  targetType: string,
  visited = new WeakSet<object>()
): number {
  if (obj === null || typeof obj !== 'object') {
    return 0;
  }

  if (visited.has(obj)) {
    return 0;
  }

  visited.add(obj);

  let count = 0;

  if ('type' in obj && obj.type === targetType) {
    count++;
  }

  for (const value of Object.values(obj)) {
    count += countTypes(value, targetType, visited);
  }

  return count;
}