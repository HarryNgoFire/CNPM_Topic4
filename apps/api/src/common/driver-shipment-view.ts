import { ShipmentStatus } from "@prisma/client";

/** Fail closed: only a known post-pickup state exposes delivery details. */
export function driverShipmentView<T extends { status: ShipmentStatus; dropoffAddressId?: string | null; feeBreakdown?: unknown; dropoff?: unknown }>(shipment: T) {
  if (["IN_TRANSIT", "OUT_FOR_DELIVERY", "ARRIVED_DROPOFF", "DELIVERED", "DELIVERY_FAILED"].includes(shipment.status)) return shipment;
  // Explicit nulls keep the response shape stable. Snapshot in DB is untouched.
  return { ...shipment, dropoffAddressId: null, dropoff: null, feeBreakdown: null };
}
