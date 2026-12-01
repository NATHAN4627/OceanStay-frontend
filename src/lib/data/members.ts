import type { Member } from "../types";

export const demoGuest: Member = {
  _id: "demo-guest",
  memberNick: "Ocean Guest",
  memberPhone: "010-0000-0000",
  memberAddress: "Busan, South Korea",
  memberImage: "",
  memberType: "USER",
  memberStatus: "ACTIVE",
};

export const demoAdmin: Member = {
  ...demoGuest,
  _id: "demo-admin",
  memberNick: "OceanStay Admin",
  memberPhone: "",
  memberType: "ADMIN",
};

export const demoMembers: Member[] = [
  demoGuest,
  {
    ...demoGuest,
    _id: "demo-member-2",
    memberNick: "Min Park",
    memberPhone: "",
  },
  {
    ...demoGuest,
    _id: "demo-member-3",
    memberNick: "Jamie Lee",
    memberPhone: "",
    memberStatus: "BLOCK",
  },
];
