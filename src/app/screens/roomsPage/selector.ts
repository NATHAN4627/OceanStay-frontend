import type { RootState } from "../../store";

export const selectCatalog = (state: RootState) => state.roomsPage.catalog;
export const selectRoom = (state: RootState) => state.roomsPage.detail;
export const selectRoomsRevision = (state: RootState) =>
  state.roomsPage.revision;
