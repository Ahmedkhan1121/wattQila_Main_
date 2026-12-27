import { describe, expect, it } from "vitest";
import { isAllowedOrderTransition, normalizeOrderStatus, workflowStatus } from "@/lib/orderWorkflow";
import { validatePhone } from "@/lib/accountValidation";
import type { Order } from "@/types";

const order = (status: Order["status"]) => ({ status } as Order);

describe("five-state order workflow", () => {
  it("maps existing order states without requiring a data rewrite", () => {
    expect(workflowStatus("Pending Verification")).toBe("Pending");
    expect(workflowStatus("Processing")).toBe("Confirmed");
    expect(workflowStatus("Dispatched")).toBe("Confirmed");
    expect(workflowStatus("Delivered")).toBe("Completed");
    expect(normalizeOrderStatus(order("Done")).status).toBe("Completed");
  });

  it("requires WhatsApp handoff before admin confirmation and completion", () => {
    expect(isAllowedOrderTransition("Pending", "Pending Confirmation")).toBe(true);
    expect(isAllowedOrderTransition("Pending", "Confirmed")).toBe(false);
    expect(isAllowedOrderTransition("Pending Confirmation", "Confirmed")).toBe(true);
    expect(isAllowedOrderTransition("Confirmed", "Cancelled")).toBe(false);
    expect(isAllowedOrderTransition("Confirmed", "Completed")).toBe(true);
    expect(isAllowedOrderTransition("Completed", "Cancelled")).toBe(false);
  });
});

describe("required profile phone", () => {
  it("rejects blank and malformed phone values and accepts a valid number", () => {
    expect(validatePhone("")).toBeTruthy();
    expect(validatePhone("abc12345")).toBeTruthy();
    expect(validatePhone("+92 300 1234567")).toBeNull();
  });
});
