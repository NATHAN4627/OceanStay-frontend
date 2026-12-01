import type { RootState } from "../../store";

export const selectRooms = (state: RootState) => state.homePage.rooms;
