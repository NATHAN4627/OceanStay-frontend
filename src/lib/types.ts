export const roomTypes = {
  ONE_DOUBLE: "1 double bed",
  TWO_DOUBLE: "2 double beds",
  FOUR_DOUBLE: "4 double beds",
};

export type RoomType = keyof typeof roomTypes;
export type RoomStatus = "AVAILABLE" | "SOLD";
export const roomStatusLabels: Record<RoomStatus, string> = {
  AVAILABLE: "Available",
  SOLD: "Sold",
};

export type MemberStatus = "ACTIVE" | "BLOCK" | "DELETE";

export interface Room {
  _id: string;
  roomNumber: string;
  roomName: string;
  roomDesc?: string;
  roomType: RoomType;
  roomMaxGuests: number;
  roomPrice: number;
  roomStatus: RoomStatus;
  roomImages?: string[];
  createdAt: string;
}

export interface StayDates {
  checkInDate: string;
  checkOutDate: string;
}

export interface Member {
  _id: string;
  memberNick: string;
  memberPhone: string;
  memberAddress: string;
  memberImage: string;
  memberStatus: MemberStatus;
  memberType: "USER" | "ADMIN";
}

export interface Order {
  _id: string;
  memberId: string;
  roomId: string;
  amount: number;
  orderRoomInfo: Pick<Room, "roomName" | "roomNumber" | "roomType">;
  checkInDate?: string;
  checkOutDate?: string;
  createdAt: string;
}

export interface LoginInput {
  memberPhone: string;
  memberPassword: string;
}

export interface SignupInput extends LoginInput {
  memberNick: string;
}

export interface ProfileInput {
  memberNick: string;
  memberAddress: string;
  memberImage?: File;
  currentPassword?: string;
  newPassword?: string;
}

export type RoomFields = Pick<
  Room,
  | "roomNumber"
  | "roomName"
  | "roomDesc"
  | "roomType"
  | "roomMaxGuests"
  | "roomPrice"
>;
export type RoomUpdateFields = RoomFields & { roomStatus?: RoomStatus };

export type RoomOrder = "createdAt" | "roomPrice" | "roomNumber";

export interface RoomQuery {
  page: number;
  limit: number;
  order: RoomOrder;
  roomType?: RoomType;
}

export interface RoomCatalog {
  rooms: Room[];
  hasNext: boolean;
}

export interface PageQuery {
  page: number;
  limit: number;
}
