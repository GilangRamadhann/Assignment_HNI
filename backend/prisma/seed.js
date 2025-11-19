import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("password123", 10);

  await prisma.user.upsert({
    where: { email: "gilang@admin.com" },
    update: {},
    create: {
      email: "gilang@admin.com",
      password: passwordHash,
    },
  });

  const produkData = [
    { name: "Kapsul Habbatussauda HNI", price: 85000 },
    { name: "Madu Trigona HNI", price: 120000 },
    { name: "Teh Rosella HNI", price: 45000 },
    { name: "Minyak Zaitun HNI", price: 60000 },
    { name: "Kopi Sehat HNI", price: 55000 },
    { name: "Sari Kurma HNI", price: 75000 },
  ];

  for (const p of produkData) {
    await prisma.product.upsert({
      where: { name: p.name },
      update: {},
      create: p,
    });
  }

  console.log("Seed selesai. User login: gilang@admin.com / password123");
}

main()
  .catch((e) => {
    console.error("Gagal seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
