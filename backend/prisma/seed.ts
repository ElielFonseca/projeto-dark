import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('admin123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@darkops.com' },
    update: {},
    create: {
      email: 'admin@darkops.com',
      password: adminPassword,
      name: 'Administrador',
      role: Role.ADMIN,
    },
  });

  const userPassword = await bcrypt.hash('user123', 10);

  await prisma.user.upsert({
    where: { email: 'user@darkops.com' },
    update: {},
    create: {
      email: 'user@darkops.com',
      password: userPassword,
      name: 'Operador Demo',
      role: Role.USER,
      createdBy: admin.id,
    },
  });

  console.log('Seed concluído!');
  console.log('Admin: admin@darkops.com / admin123');
  console.log('User:  user@darkops.com / user123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
