import { PrismaClient } from "@prisma/client";
import { SignJWT } from "jose";

const base = process.argv[2] ?? "http://localhost:3005";
const prisma = new PrismaClient();

async function tokenFor(email) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error("user not found");
  return new SignJWT({ role: user.role, tenantId: user.tenantId })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(new TextEncoder().encode("mizan-local-dev-secret-change-me"));
}

function parseForms(html) {
  return [...html.matchAll(/<form[^>]*>([\s\S]*?)<\/form>/g)].map((match) => {
    const body = match[1];
    const actionId = body.match(/\$ACTION_ID_([a-f0-9]+)/)?.[1] ?? null;
    const hidden = {};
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

async function submit(url, token, form) {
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

async function page(url, token) {
  const res = await fetch(`${base}${url}`, { headers: { Cookie: `mizan_session=${token}` } });
  return { status: res.status, html: await res.text() };
}

async function main() {
  const sellerToken = await tokenFor("owner@atlas.demo");
  const accountantToken = await tokenFor("merve@mizan.demo");

  const beforeInvoices = await prisma.invoice.count();
  const orders = await page("/orders?status=ISSUES", sellerToken);
  const orderForms = parseForms(orders.html);
  const invoiceForm = orderForms.find((form) => form.text.includes("Fatura kes") && form.hidden.orderId);
  if (!invoiceForm) throw new Error("invoice form not found");
  const invoiceResult = await submit("/orders?status=ISSUES", sellerToken, invoiceForm);
  const afterInvoices = await prisma.invoice.count();
  console.log("invoice action", invoiceResult, "count", beforeInvoices, "->", afterInvoices);

  const varianceForms = parseForms(orders.html);
  const varianceForm = varianceForms.find((form) => form.text.includes("Onayla") && form.hidden.orderId);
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
