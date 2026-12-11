'use client';

import { assignmentPrefixMap } from "@/lib/prefixes/assignment";
import { generateFieldNames, PrefixMap } from "@/lib/utils/prefix";
import { createContext, useContext, useMemo } from "react";

type PrefixContextType = {
  fieldNames: Record<string, string>;
  rootPrefix: string;
  prefixMap: PrefixMap;
};

const PrefixContext = createContext<PrefixContextType | undefined>(undefined);

export function usePrefix() {
  const context = useContext(PrefixContext);

  if (!context) {
    throw new Error('usePrefixes must be used within a PrefixProvider');
  }

  return context;
}

export function PrefixProvider({
  children,
  prefixMap
}: {
  children: React.ReactNode,
  prefixMap?: PrefixMap
}) {
  const map = prefixMap || assignmentPrefixMap;

  const fieldNames = useMemo(() => generateFieldNames(map) ?? {}, [map]);
  const rootPrefix = Object.entries(map)[0][1].prefix;

  return (
    <PrefixContext.Provider value={{ fieldNames, rootPrefix, prefixMap: map }}>
      { children }
    </PrefixContext.Provider>
  )
}