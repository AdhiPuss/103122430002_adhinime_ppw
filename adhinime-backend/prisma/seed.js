import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL?.toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error(
      'ADMIN_EMAIL dan ADMIN_PASSWORD harus diatur di file .env',
    );
  }

  if (password.length < 8) {
    throw new Error('Password Admin minimal 8 karakter.');
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const admin = await prisma.user.upsert({
    where: {
      email,
    },

    update: {
      role: 'admin',
    },

    create: {
      email,
      passwordHash,
      role: 'admin',
    },

    select: {
      id: true,
      email: true,
      role: true,
    },
  });

  console.log('================================');
  console.log('ADMIN BERHASIL DISEDIAKAN');
  console.log('================================');
  console.log(`ID    : ${admin.id}`);
  console.log(`Email : ${admin.email}`);
  console.log(`Role  : ${admin.role}`);
  console.log('================================');
}

main()
  .catch((error) => {
    console.error('Gagal membuat Admin:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
