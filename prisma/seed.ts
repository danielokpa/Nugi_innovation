// import { PrismaClient } from '@prisma/client';

// const prisma = new PrismaClient();

// async function main() {
//   // Add rolepermissions to the rolepermissions table
//   await prisma.rolepermission.createMany({
//     data: [
//       {
//         role_id: 1,
//         permission: 'create:users',
//       },
//       {
//         role_id: 1,
//         permission: 'read:users',
//       },
//       // Add more rolepermissions as needed
//     ],
//   });
// }

// main()
//   .catch((e) => {
//     console.error(e);
//     process.exit(1);
//   })
//   .finally(async () => {
//     await prisma.$disconnect();
//   });

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.role.upsert({
    where: { name: 'admin' },
    update: {},
    create: { name: 'admin', description: 'Administrator role' },
  });

  await prisma.role.upsert({
    where: { name: 'staff' },
    update: {},
    create: { name: 'staff', description: 'Staff role' },
  });

  await prisma.role.upsert({
    where: { name: 'student' },
    update: {},
    create: { name: 'student', description: 'Student role' },
  });
  
  const adminRole = await prisma.role.findUnique({ where: { name: 'admin' } });
  const staffRole = await prisma.role.findUnique({ where: { name: 'staff' } });
  const studentRole = await prisma.role.findUnique({ where: { name: 'student' } });

  if (adminRole) {
    await prisma.rolepermission.createMany({
      data: [
        { role_id: adminRole.id, permission: 'create:users' },
        { role_id: adminRole.id, permission: 'read:users' },
        { role_id: adminRole.id, permission: 'update:users' },
        { role_id: adminRole.id, permission: 'delete:users' },
      ],
      skipDuplicates: true,
    });
  }
  if (staffRole) {
    await prisma.rolepermission.createMany({
      data: [
        { role_id: staffRole.id, permission: 'read:users' },
        { role_id: staffRole.id, permission: 'update:users' },
      ],
      skipDuplicates: true,
    });
  }

  if (studentRole) {
    await prisma.rolepermission.createMany({
      data: [
        { role_id: studentRole.id, permission: 'read:own:profile' },
        { role_id: studentRole.id, permission: 'update:own:profile' },
      ],
      skipDuplicates: true,
    });
  }
}




main()
  .then(() => prisma.$disconnect())
  .catch((error) => {
    console.error(error);
    prisma.$disconnect();
    process.exit(1);
  });