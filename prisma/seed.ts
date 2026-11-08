import { ClassPermissions } from "@/constants/permissions";
import { getClasses } from "@/data/class";
import { PrismaClient } from "@/generated/prisma";
import { mapPermissions } from "@/lib/permissions";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const permissions: Record<string, string[]> = {
  classes: mapPermissions(ClassPermissions)
}

async function main() {
  const classes = await getClasses({ id: true }) as { id: string }[];

  /** Permissions seeding */
  const seedPermissions = async () => {
    if (!permissions) return;

    await Promise.all(Object.values(permissions).map(async (list) => {
      /** Classes */
      list.map(async (permission, index) => {
        try {
          await prisma.permission.upsert({
            where: { name: permission },
            update: {},
            create: { 
              name: permission,
              classes: {
                connect: classes.map(({ id }) => ({ id }))
              }
            }
          });

          console.log(`Sucessfuly seeded permission: ${permission}`);
        } catch (error) {
          console.error(`Failed to seed permission: ${permission}, index: ${index}`, error);
        }
      });
    }));
  }

  await seedPermissions();
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });