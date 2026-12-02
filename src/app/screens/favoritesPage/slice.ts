import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Room } from "../../../lib/types";

interface FavoritesPageState {
  idsByMember: Record<string, string[]>;
  rooms: Room[];
}

const initialState: FavoritesPageState = {
  idsByMember: {},
  rooms: [],
};

const favoritesPageSlice = createSlice({
  name: "favoritesPage",
  initialState,
  reducers: {
    setFavoriteIds: (
      state,
      action: PayloadAction<{ memberId: string; ids: string[] }>,
    ) => {
      const { memberId, ids } = action.payload;
      state.idsByMember[memberId] = ids;
    },
    setFavoriteRooms: (state, action: PayloadAction<Room[]>) => {
      state.rooms = action.payload;
    },
  },
});

export const { setFavoriteIds, setFavoriteRooms } = favoritesPageSlice.actions;

const FavoritesPageReducer = favoritesPageSlice.reducer;
export default FavoritesPageReducer;
