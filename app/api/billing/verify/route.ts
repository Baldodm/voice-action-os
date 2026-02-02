import { NextResponse } from "next/server";
import { verifyReceipt } from "../../../../lib/iap";

export async function POST(request: Request) {
  const payload = await request.json();
  const result = await verifyReceipt(payload);
  return NextResponse.json(result);
}
