import { NextResponse } from "next/server";
import { getOrders, claimOrderDigest, finishOrderDigest, releaseOrderDigest } from "@/lib/storage";
import { sendPendingOrdersDigest } from "@/lib/orderNotification";
import { normalizeOrderStatus } from "@/lib/orderWorkflow";

export const runtime = "nodejs";
export const maxDuration = 60;

function pakistanDate() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Karachi", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const date = pakistanDate();
  let claimed = false;
  try {
    claimed = await claimOrderDigest(date);
    if (!claimed) return NextResponse.json({ success: true, skipped: true, date });

    const orders = (await getOrders()).map(normalizeOrderStatus)
      .filter((order) => order.status === "Pending" || order.status === "Pending Confirmation")
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    const result = await sendPendingOrdersDigest(orders, date);
    if (result !== "sent") {
      await releaseOrderDigest(date);
      return NextResponse.json({ error: `Digest email ${result}` }, { status: result === "not_configured" ? 503 : 502 });
    }
    await finishOrderDigest(date);
    return NextResponse.json({ success: true, date, count: orders.length });
  } catch (error) {
    if (claimed) await releaseOrderDigest(date).catch(() => undefined);
    console.error("Order digest failed", error);
    return NextResponse.json({ error: "Unable to send the order digest" }, { status: 500 });
  }
}
