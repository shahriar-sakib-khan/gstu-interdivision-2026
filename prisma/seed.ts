import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const MATCHES = [
  { id: '1', date: '16 July 2026', time: '4:00 PM', homeTeam: 'Rangpur', awayTeam: 'Sylhet', status: 'SCHEDULED' },
  { id: '2', date: '17 July 2026', time: '3:30 PM', homeTeam: 'Khulna', awayTeam: 'Barishal', status: 'SCHEDULED' },
  { id: '3', date: '17 July 2026', time: '4:30 PM', homeTeam: 'Mymensingh', awayTeam: 'Rajshahi', status: 'SCHEDULED' },
  { id: '4', date: '19 July 2026', time: '3:30 PM', homeTeam: 'Sylhet', awayTeam: 'Barishal', status: 'SCHEDULED' },
  { id: '5', date: '19 July 2026', time: '4:30 PM', homeTeam: 'Dhaka', awayTeam: 'Rajshahi', status: 'SCHEDULED' },
  { id: '6', date: '20 July 2026', time: '3:30 PM', homeTeam: 'Rangpur', awayTeam: 'Khulna', status: 'SCHEDULED' },
  { id: '7', date: '20 July 2026', time: '4:30 PM', homeTeam: 'Chattogram', awayTeam: 'Mymensingh', status: 'SCHEDULED' },
  { id: '8', date: '21 July 2026', time: '3:30 PM', homeTeam: 'Rangpur', awayTeam: 'Barishal', status: 'SCHEDULED' },
  { id: '9', date: '21 July 2026', time: '4:30 PM', homeTeam: 'Sylhet', awayTeam: 'Khulna', status: 'SCHEDULED' },
  { id: '10', date: '22 July 2026', time: '3:30 PM', homeTeam: 'Mymensingh', awayTeam: 'Dhaka', status: 'SCHEDULED' },
  { id: '11', date: '22 July 2026', time: '4:30 PM', homeTeam: 'Chattogram', awayTeam: 'Rajshahi', status: 'SCHEDULED' },
  { id: '12', date: '23 July 2026', time: '4:30 PM', homeTeam: 'Dhaka', awayTeam: 'Chattogram', status: 'SCHEDULED' },
  { id: '13', date: 'TBD', time: 'TBD', homeTeam: 'TBD', awayTeam: 'TBD', status: 'SCHEDULED' },
  { id: '14', date: 'TBD', time: 'TBD', homeTeam: 'TBD', awayTeam: 'TBD', status: 'SCHEDULED' },
  { id: '15', date: 'TBD', time: 'TBD', homeTeam: 'TBD', awayTeam: 'TBD', status: 'SCHEDULED' }
];

async function main() {
  console.log('Start seeding...');

  // 1. Create Admin
  const adminPassword = process.env.ADMIN_PASSWORD || 'gstu2026';
  const hashedPassword = await bcrypt.hash(adminPassword, 10);
  
  await prisma.admin.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      passwordHash: hashedPassword,
    },
  });
  console.log('Admin seeded (username: admin)');

  // 2. Create Matches
  for (const match of MATCHES) {
    await prisma.match.upsert({
      where: { id: match.id },
      update: {},
      create: {
        id: match.id,
        date: match.date,
        time: match.time,
        homeTeam: match.homeTeam,
        awayTeam: match.awayTeam,
        status: match.status,
      },
    });
  }
  console.log('Matches seeded');
  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
