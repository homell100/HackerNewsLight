import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("testpassword123", 10);

  await prisma.user.upsert({
    where: { username: "testuser" },
    update: {},
    create: {
      username: "testuser",
      password: hashedPassword,
    },
  });

  console.log("Test user created: testuser / testpassword123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
