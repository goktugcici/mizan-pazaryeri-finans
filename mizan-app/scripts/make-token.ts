import "dotenv/config";
import { SignJWT } from "jose";
import { createPrismaClient } from "../src/lib/prisma-client";

const prisma = createPrismaClient();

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
    .sign(new TextEncoder().encode(process.env.AUTH_SECRET ?? "mizan-local-dev-secret-change-me"));
  console.log(token);
  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error(error);
  await prisma.$disconnect();
  process.exit(1);
});
