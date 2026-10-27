import { PrismaClient } from "@prisma/client";
import { SignJWT } from "jose";

const prisma = new PrismaClient();

async function main() {
  const email = process.argv[2];
  if (!email) throw new Error("email required");
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error("user not found");
  const token = await new SignJWT({ role: user.role, tenantId: user.tenantId })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(new TextEncoder().encode("mizan-local-dev-secret-change-me"));
  console.log(token);
  await prisma.$disconnect();
}

main();
