import { getCollections, getUserCollections } from "@/data/collection";
import CollectionsPageClient from "./Collections";
import { getClasses } from "@/data/class/class";
import { DatabaseAction } from "@/types/Database";

export default async function Collections() {
  const collectionsRes = getUserCollections({});
  const classesRes = getClasses();

  const res = {
    collections: collectionsRes,
    classes: classesRes,
  } as unknown as Record<string, DatabaseAction<{ id: string; name: string }[]>>

  return (
    <CollectionsPageClient res={res} />
  )
}