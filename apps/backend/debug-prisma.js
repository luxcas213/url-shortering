import { PrismaClient } from '@prisma/client';

console.log('Testing PrismaClient initialization...');
console.log('Env DATABASE_URL:', process.env.DATABASE_URL);

try {
  // Test 1: Empty constructor (Expected to work per user request, but failing)
  console.log('--- Attempting new PrismaClient() ---');
  const prisma1 = new PrismaClient();
  console.log('Success (Empty)');
  await prisma1.$disconnect();
} catch (e) {
  console.error('Failed (Empty):', e.message);
}

try {
  // Test 2: Minimal options (to verify "non-empty" requirement)
  console.log('--- Attempting new PrismaClient({}) ---');
  const prisma2 = new PrismaClient({});
  console.log('Success ({})');
  await prisma2.$disconnect();
} catch (e) {
  console.error('Failed ({}):', e.message);
}

try {
   // Test 3: Explicit datasource (Fallback known path)
   console.log('--- Attempting new PrismaClient({ datasources: ... }) ---');
   const prisma3 = new PrismaClient({
     datasourceUrl: process.env.DATABASE_URL
   });
   console.log('Success (Explicit)');
   await prisma3.$disconnect();
} catch (e) {
    console.error('Failed (Explicit):', e.message);
}
