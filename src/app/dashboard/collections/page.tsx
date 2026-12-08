import { getCollections } from "@/data/collection";
import CollectionsPageClient from "./Collections";
import { getClasses } from "@/data/class/class";
import { DatabaseAction } from "@/types/Database";

export default async function Collections() {
  const collectionsRes = getCollections();
  const classesRes = getClasses();

  const res = {
    collections: collectionsRes,
    classes: classesRes,
  }

  return (
    <CollectionsPageClient res={res}  />
  )
}