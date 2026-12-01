import type { Order } from "../types";
import { demoGuest } from "./members";

export const demoOrders: Order[] = [
  {
    _id: "demo-order-1",
    memberId: demoGuest._id,
    roomId: "sea-breeze-double",
    amount: 135000,
    orderRoomInfo: {
      roomName: "Sea Breeze Double",
      roomNumber: "105",
      roomType: "ONE_DOUBLE",
    },
    checkInDate: "2026-11-14",
    checkOutDate: "2026-11-16",
    createdAt: "2026-11-03T10:00:00.000Z",
  },
];
