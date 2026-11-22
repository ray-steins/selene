import { Class, ClassCollection } from "@/generated/prisma"
import { DatabaseAction } from "@/types/Database"

function NoCollections() {
  return (
    <h1>You don't have any collections or classes yet</h1>
  )
}

export default function CollectionsPageClient({
  res
}: {
  res: {
    classes: DatabaseAction<Class[]>
    collections: DatabaseAction<ClassCollection[]>
  }
}) {
  return (
    <div>

    </div>
  )
}