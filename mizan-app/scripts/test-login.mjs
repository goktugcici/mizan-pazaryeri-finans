const base = process.argv[2] ?? "http://localhost:3005";
const email = process.argv[3] ?? "owner@atlas.demo";
const password = process.argv[4] ?? "demo1234";

const login = await fetch(`${base}/login`);
const html = await login.text();
const match = html.match(/\$ACTION_ID_([a-f0-9]+)/);
if (!match) throw new Error("action id not found");
const actionId = match[1];
console.log("action", actionId);

const form = new FormData();
form.set("email", email);
form.set("password", password);
form.set(`$ACTION_ID_${actionId}`, "");

const response = await fetch(`${base}/login`, {
  method: "POST",
  body: form,
  headers: { "Next-Action": actionId },
  redirect: "manual",
});

console.log("status", response.status);
console.log("headers", Object.fromEntries(response.headers.entries()));
const text = await response.text();
console.log("body", text.slice(0, 500));
