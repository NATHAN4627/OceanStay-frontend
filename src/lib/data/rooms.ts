import type { Room } from "../types";

export const demoRooms: Room[] = [
  {
    _id: "shoreline-double",
    roomNumber: "201",
    roomName: "Shoreline Double",
    roomDesc:
      "Wake up to the water in a sunlit double room with soft linen, warm oak, and a window seat made for slow mornings.",
    roomType: "ONE_DOUBLE",
    roomMaxGuests: 2,
    roomPrice: 150000,
    roomStatus: "AVAILABLE",
    roomImages: ["/images/shoreline.jpg"],
    createdAt: "2026-11-26",
  },
  {
    _id: "tide-twin",
    roomNumber: "302",
    roomName: "Tide Twin",
    roomDesc:
      "Two double beds and a wide ocean window make this a comfortable base for long conversations and unhurried days together.",
    roomType: "TWO_DOUBLE",
    roomMaxGuests: 4,
    roomPrice: 220000,
    roomStatus: "AVAILABLE",
    roomImages: ["/images/tide.jpg"],
    createdAt: "2026-11-25",
  },
  {
    _id: "horizon-suite",
    roomNumber: "401",
    roomName: "Horizon Suite",
    roomDesc:
      "Our roomiest stay pairs four double beds with a private lounge and sweeping views of the coast as the light changes.",
    roomType: "FOUR_DOUBLE",
    roomMaxGuests: 8,
    roomPrice: 360000,
    roomStatus: "AVAILABLE",
    roomImages: ["/images/horizon.jpg"],
    createdAt: "2026-11-24",
  },
];
