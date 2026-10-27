import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    ok: true,
    service: "mizan-app",
    mode: "demo",
    timestamp: new Date().toISOString(),
  });
}
