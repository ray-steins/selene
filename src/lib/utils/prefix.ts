import { capitalize } from "./stringUtils"

export type PrefixMap = {
  [key: string]: Prefix
}

export type Prefix = {
  prefix: string,
  subprefixes?: PrefixMap
}

export const dynamicPrefix = (count: number, sub?: PrefixMap) => {
  const t: Record<string, Prefix> = {}

  for (let i = 0; i < count; i++) {
    t[i] = {
      prefix: String(i),
      subprefixes: sub
    }
  }

  return t;
}

export function generateFieldNames(
  map: PrefixMap,
  parentKey = '',
  parentPrefix = ''
) {
  let names: Record<string, string> = {};

  for (const [k, v] of Object.entries(map)) {
    if (!v) continue;
    
    const key = parentKey ? `${parentKey}${capitalize(k)}` : k;
    const prefix = parentPrefix ? `${parentPrefix}${v.prefix}.` : `${v.prefix}.`;
    names[key] = prefix;

    if (v.subprefixes) {
      const nested = generateFieldNames(v.subprefixes, key, prefix);
      names = { ...names, ...nested }; 
    }
  }
  return names;
}

export function sortPrefixMapArray(array: [string, FormDataEntryValue][], symbol = '.') {
  const t: Record<string, any> = {}

  for (const v of array) {
    let current: Record<string, any> = t;

    const key = v[0]
    const val = v[1]

    const keyTree = key.split(`${symbol}`);
    for (const k of keyTree) {
      if (!current[k]) {
        let value = {};
        if (keyTree.indexOf(k) === keyTree.length - 1) value = val
        current[k] = value;
      }
      current = current[k];
    }
  }

  return t
}