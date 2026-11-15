import "dotenv/config";
import { SignJWT } from "jose";
import { createPrismaClient } from "../src/lib/prisma-client";

/**
 * Server Action smoke testi.
 *
 * Gerçek bir tarayıcı yerine form POST'larını taklit eder: fatura kesme, mutabakat
 * farkı onaylama, pazaryeri senkronizasyonu ve belge onaylama akışlarını dener.
 *
 * Kullanım (sunucu açıkken):
 *   npx tsx scripts/test-actions.ts http://localhost:3000
 *
 * DİKKAT: Demo verisini değiştirir. Sonrasında `npm run db:seed` ile sıfırlayın.
 */

const base = process.argv[2] ?? "http://localhost:3000";
const prisma = createPrismaClient();

const secret = new TextEncoder().encode(
  process.env.AUTH_SECRET ?? "mizan-local-dev-secret-change-me",
);

type ParsedForm = {
  actionId: string | null;
  hidden: Record<string, string>;
  text: string;
};

async function tokenFor(email: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error(`user not found: ${email}`);
  return new SignJWT({ role: user.role, tenantId: user.tenantId })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
}

function parseForms(html: string): ParsedForm[] {
  return [...html.matchAll(/<form[^>]*>([\s\S]*?)<\/form>/g)].map((match) => {
    const body = match[1];
    const actionId = body.match(/\$ACTION_ID_([a-f0-9]+)/)?.[1] ?? null;
    const hidden: Record<string, string> = {};
    for (const input of body.matchAll(/<input[^>]*>/g)) {
      const tag = input[0];
      const name = tag.match(/name="([^"]+)"/)?.[1];
      const value = tag.match(/value="([^"]*)"/)?.[1] ?? "";
      if (name) hidden[name] = value;
    }
    const text = body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    return { actionId, hidden, text };
  });
}

async function submit(url: string, token: string, form: ParsedForm) {
  const fd = new FormData();
  for (const [key, value] of Object.entries(form.hidden)) fd.set(key, value);
  fd.set(`$ACTION_ID_${form.actionId}`, "");
  const res = await fetch(`${base}${url}`, {
    method: "POST",
    body: fd,
    redirect: "manual",
    headers: { Cookie: `mizan_session=${token}` },
  });
  return { status: res.status, location: res.headers.get("location") };
}

async function page(url: string, token: string) {
  const res = await fetch(`${base}${url}`, { headers: { Cookie: `mizan_session=${token}` } });
  return { status: res.status, html: await res.text() };
}

async function main() {
  const sellerToken = await tokenFor("owner@atlas.demo");
  const accountantToken = await tokenFor("merve@mizan.demo");

  const beforeInvoices = await prisma.invoice.count();
  const orders = await page("/orders?status=ISSUES", sellerToken);
  const invoiceForm = parseForms(orders.html).find(
    (form) => form.text.includes("Fatura kes") && form.hidden.orderId,
  );
  if (!invoiceForm) throw new Error("invoice form not found");
  const invoiceResult = await submit("/orders?status=ISSUES", sellerToken, invoiceForm);
  const afterInvoices = await prisma.invoice.count();
  console.log("invoice action", invoiceResult, "count", beforeInvoices, "->", afterInvoices);

  const varianceForm = parseForms(orders.html).find(
    (form) => form.text.includes("Onayla") && form.hidden.orderId,
  );
  if (varianceForm) {
    const beforeApproved = await prisma.reconciliationMatch.count({ where: { status: "APPROVED" } });
    const result = await submit("/orders?status=ISSUES", sellerToken, varianceForm);
    const afterApproved = await prisma.reconciliationMatch.count({ where: { status: "APPROVED" } });
    console.log("variance action", result, "approved", beforeApproved, "->", afterApproved);
  } else {
    console.log("no variance form found on filtered page");
  }

  const integrations = await page("/integrations", sellerToken);
  const syncForm = parseForms(integrations.html).find((form) => form.text.includes("Senkronize et"));
  if (syncForm) {
    const result = await submit("/integrations", sellerToken, syncForm);
    console.log("sync action", result);
  }

  const accountant = await page("/accountant", accountantToken);
  const docForm = parseForms(accountant.html).find((form) => form.text.includes("Onayla"));
  if (docForm) {
    const beforeDocs = await prisma.document.count({ where: { status: "APPROVED" } });
    const result = await submit("/accountant", accountantToken, docForm);
    const afterDocs = await prisma.document.count({ where: { status: "APPROVED" } });
    console.log("document action", result, "approved docs", beforeDocs, "->", afterDocs);
  } else {
    console.log("no document form found");
  }

  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error(error);
  await prisma.$disconnect();
  process.exit(1);
});
