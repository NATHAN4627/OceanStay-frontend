import type { RootState } from "../../store";

export const selectCatalog = (state: RootState) => state.roomsPage.catalog;
export const selectRoom = (state: RootState) => state.roomsPage.detail;
export const selectRoomId = (state: RootState) => state.roomsPage.detailId;
export const selectRoomsRevision = (state: RootState) =>
  state.roomsPage.revision;
