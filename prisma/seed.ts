import { APP_CONFIGS } from "@/constants/app";
import { ClassPermissions } from "@/constants/permissions";
import { ClassRolePermissions } from "@/constants/roles";
import { getAssignments } from "@/data/assignment";
import { getClasses } from "@/data/class";
import { Assignment, PrismaClient } from "@/generated/prisma";
import { mapPermissions } from "@/lib/permissions";
import { mapRolePermissions } from "@/lib/roles";
import { neutralizeString } from "@/lib/utils/stringUtils";
import { PrismaPg } from "@prisma/adapter-pg";
import { customAlphabet } from "nanoid";
import { Pool } from "pg";

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const permissions = {
  class: mapPermissions(ClassPermissions)
} satisfies Record<string, string[]>;

const roles = {
  class: mapRolePermissions(ClassRolePermissions, permissions.class)
} satisfies Record<string, Record<string, string[]>>

async function seedClassRolesAndPerms() {
  const classes = await getClasses({ id: true }) as { id: string }[];

  /** Class permissions seeding */
  const seedClassPermissions = async () => {
    if (!permissions.class) return;
    
    await Promise.all(permissions.class.map(async (permission, index) => {
      try {
        const result = await prisma.classPermission.upsert({
          where: { name: permission },
          update: {},
          create: { 
            name: permission,
            classes: {
              connect: classes.map(({ id }) => ({ id }))
            }
          }
        });

        console.log(`Sucessfuly seeded permission: ${result.name}`);
      } catch (error) {
        console.error(`Failed to seed permission: ${permission}, index: ${index}`, error);
        throw error;
      }
    }));
  }

  /** Class roles seeding */
  const seedClassRoles = async () => {
    if (!roles.class) return;

    await Promise.all(Object.entries(roles.class).map(async ([role, permissions]) => {
      const permissionRecord = permissions.map(v => ({ name :v }));

      await Promise.all(classes.map(async ({ id: classId }) => {
        try {
          const result = await prisma.classRole.upsert({
            where: { name_classId: { name: role, classId } },
            update: {
              permissions: { set: permissionRecord }
            },
            create: {
              name: role,
              permissions: { connect: permissionRecord },
              classId
            }
          });

          console.log(`Sucessfuly seeded ${result.name} on class ${classId}`);
        } catch (error) {
          console.error(`Failed to seed role ${role} on class ${classId}`);
          throw error
        }
      }));
    }));
  }

  await seedClassPermissions();
  await seedClassRoles();  
}

async function populateAssignmentShortId() {
  await prisma.$transaction(async (tx) => {
    const assignments = await tx.assignment.findMany();

    await Promise.all(assignments.map(async (assignment) => {
      try {
        const generateId = customAlphabet(
          APP_CONFIGS.nanoid.CHARS,
          APP_CONFIGS.nanoid.LENGTH
        );

        const id = generateId();
        const slug = neutralizeString(assignment.title);

        const shortId = `${slug}-${id}`;

        await tx.assignment.update({
          where: { id: assignment.id },
          data: { shortId }
        });

        console.log(`Populated assignment ${assignment.title}`, assignment.id);
      } catch (error) {
        console.error(`Failed to populate shortId: ${assignment.title}`, assignment.id);
        throw error
      }
    }));
  })
}

async function main() {}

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