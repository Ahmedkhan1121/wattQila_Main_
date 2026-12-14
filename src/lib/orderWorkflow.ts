import type { Order, OrderStatus, WorkflowOrderStatus } from "@/types";

/** Collapse legacy order states into WattQila's five current business states. */
export function workflowStatus(status: OrderStatus): WorkflowOrderStatus {
  switch (status) {
    case "Pending Verification":
      return "Pending";
    case "Processing":
    case "Dispatched":
      return "Confirmed";
    case "Delivered":
    case "Done":
      return "Completed";
    default:
      return status;
  }
}

export function orderInWorkflowStatus(order: Order, status: WorkflowOrderStatus): boolean {
  return workflowStatus(order.status) === status;
}

export function normalizeOrderStatus(order: Order): Order {
  const status = workflowStatus(order.status);
  return status === order.status ? order : { ...order, status };
}

export const WORKFLOW_ORDER_STATUSES: WorkflowOrderStatus[] = [
  "Pending",
  "Pending Confirmation",
  "Confirmed",
  "Cancelled",
  "Completed",
];

export function isAllowedOrderTransition(
  current: WorkflowOrderStatus,
  next: WorkflowOrderStatus,
): boolean {
  if (current === next) return true;
  if (current === "Pending") return next === "Pending Confirmation" || next === "Cancelled";
  if (current === "Pending Confirmation") return next === "Confirmed" || next === "Cancelled";
  if (current === "Confirmed") return next === "Completed";
  return false;
}
