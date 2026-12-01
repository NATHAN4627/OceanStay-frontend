import type { RootState } from "../../store";

export const selectAdminRooms = (state: RootState) => state.adminPage.rooms;
export const selectAdminMembers = (state: RootState) => state.adminPage.members;
