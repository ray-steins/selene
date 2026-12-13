import { APP_CONFIGS } from "@/constants/app";
import { ClassPermissions } from "@/constants/permissions";
import { ClassRolePermissions } from "@/constants/roles";
import { getClasses } from "@/data/class/class";
import { PrismaClient } from "@/generated/prisma/client";
import { mapPermissions } from "@/lib/permissions";
import { mapRolePermissions } from "@/lib/roles";
import { generateShortId, neutralizeString } from "@/lib/utils/stringUtils";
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
  const classes = await prisma.class.findMany({
    select: { id: true }
  });

  console.log('Initiating class roles and perms seed...');

  /** Class permissions seeding */
  const seedClassPermissions = async () => {
    if (!permissions.class) return;

    console.log('Seeding class perms...');
    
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

    console.log('Seeding class roles...');

    await Promise.all(Object.entries(roles.class).map(async ([role, permissions]) => {
      const permissionRecord = permissions.map(v => ({ name :v }));

      await Promise.all(classes.map(async ({ id: classId }) => {
        const shortId = generateShortId();

        try {
          const result = await prisma.classRole.upsert({
            where: { name_classId: { name: role, classId } },
            update: {
              permissions: { set: permissionRecord },
              shortId
            },
            create: {
              name: role,
              permissions: { connect: permissionRecord },
              shortId,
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

async function populateClassShortId() {
  await prisma.$transaction(async (tx) => {
    const classes = await tx.class.findMany();

    await Promise.all(classes.map(async (data) => {
      try {
        const shortId = generateShortId();

        await tx.class.update({
          where: { id: data.id },
          data: { shortId }
        });

        console.log(`Populated class ${data.name}`, data.id);
      } catch (error) {
        console.error(`Failed to populate shortId: ${data.name}`, data.id);
        throw error
      }
    }));
  },
  {
    maxWait: 5000,
    timeout: 15000,
  })
}

async function populateAssignmentShortId() {
  await prisma.$transaction(async (tx) => {
    const assignments = await tx.assignment.findMany();

    await Promise.all(assignments.map(async (assignment) => {
      try {
        const shortId = generateShortId();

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
  },
  {
    maxWait: 5000,
    timeout: 15000,
  })
}

async function main() {
  await seedClassRolesAndPerms();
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