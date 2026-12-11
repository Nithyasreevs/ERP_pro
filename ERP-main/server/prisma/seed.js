import 'dotenv/config';
import bcrypt from 'bcrypt';
import { PrismaClient, Role } from '@prisma/client';

const prisma = new PrismaClient();

const BRANCHES = [
  { name: 'Branch A', code: 'B1', latitude: 13.0827, longitude: 80.2707 },
  { name: 'Branch B', code: 'B2', latitude: 13.0418, longitude: 80.2341 },
  { name: 'Branch C', code: 'B3', latitude: 12.9716, longitude: 80.2435 },
  { name: 'Branch D', code: 'B4', latitude: 13.1143, longitude: 80.1548 },
];

const DEFAULT_SETTINGS = [
  { key: 'headApprovalLimitPaise', value: 1000000 },
  { key: 'fineCapPercent', value: 5 },
  { key: 'disputeHours', value: 24 },
  { key: 'pfPercent', value: 12 },
  { key: 'pfCeilingPaise', value: 1500000 },
  { key: 'paidLeavesPerYear', value: 12 },
  { key: 'workingDaysPerMonth', value: 26 },
  {
    key: 'incrementTiers',
    value: [
      { min: 85, pct: 10 },
      { min: 70, pct: 7 },
      { min: 55, pct: 4 },
      { min: 0, pct: 0 },
    ],
  },
  {
    key: 'incentive',
    value: {
      perAdmissionPaise: 100000,
      bonusPaise: 200000,
    },
  },
];

async function main() {
  console.log('Seeding ARROW Institute ERP database...');

  for (const branch of BRANCHES) {
    await prisma.branch.upsert({
      where: { code: branch.code },
      update: {},
      create: {
        name: branch.name,
        code: branch.code,
        latitude: branch.latitude,
        longitude: branch.longitude,
        isActive: true,
      },
    });
  }
  console.log(`Seeded ${BRANCHES.length} branches.`);

  const ownerEmail = 'owner@arrow.local';
  const ownerPassword = process.env.SEED_OWNER_PASSWORD || 'ChangeMe@123';
  const passwordHash = await bcrypt.hash(ownerPassword, 12);

  await prisma.user.upsert({
    where: { email: ownerEmail },
    update: {},
    create: {
      name: 'Institute Owner',
      email: ownerEmail,
      passwordHash,
      role: Role.OWNER,
      branchId: null,
      designation: 'Managing Director',
      department: 'Executive',
      salaryPaise: 0n,
      isActive: true,
      mustChangePassword: false,
    },
  });
  console.log(`Seeded owner user (${ownerEmail}).`);

  for (const setting of DEFAULT_SETTINGS) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: {},
      create: {
        key: setting.key,
        value: setting.value,
        updatedBy: 'seed',
      },
    });
  }
  console.log(`Seeded ${DEFAULT_SETTINGS.length} default settings.`);
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
