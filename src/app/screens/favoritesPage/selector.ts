import type { RootState } from "../../store";

export const selectFavoriteIds = (state: RootState, memberId: string) =>
  state.favoritesPage.idsByMember[memberId];
export const selectFavoriteRooms = (state: RootState) =>
  state.favoritesPage.rooms;
export const selectFavoritesMemberId = (state: RootState) =>
  state.favoritesPage.memberId;
