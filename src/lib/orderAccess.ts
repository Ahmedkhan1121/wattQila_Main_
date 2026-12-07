import { cookies } from "next/headers";
import { getSession } from "@/lib/auth";
import { getUserById } from "@/lib/storage";
import { orderCookieName, verifyOrderToken } from "@/lib/orderToken";
import { Order } from "@/types";

/**
 * True only for an admin, the authenticated owner, or the browser that placed
 * a guest order (proven by its signed HttpOnly order token cookie).
 */
export async function canAccessOrder(order: Order): Promise<boolean> {
  const session = await getSession();
  if (session?.role === "admin") return true;

  if (session?.role === "customer") {
    const user = await getUserById(session.sub);
    if (
      order.userId === session.sub ||
      Boolean(user && order.shipping.email.toLowerCase() === user.email.toLowerCase())
    ) {
      return true;
    }
  }

  const store = await cookies();
  return verifyOrderToken(store.get(orderCookieName(order.id))?.value, order.id);
}
