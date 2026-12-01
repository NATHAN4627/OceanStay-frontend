import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { initialRequest, type RequestState } from "../../../lib/requestState";
import type { Room } from "../../../lib/types";

interface FavoritesPageState {
  idsByMember: Record<string, string[]>;
  rooms: RequestState<Room[]>;
  memberId: string;
}

const initialState: FavoritesPageState = {
  idsByMember: {},
  rooms: initialRequest([]),
  memberId: "",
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
    setFavoriteRooms: (
      state,
      action: PayloadAction<{ memberId: string; rooms: RequestState<Room[]> }>,
    ) => {
      state.rooms = action.payload.rooms;
      state.memberId = action.payload.memberId;
    },
  },
});

export const { setFavoriteIds, setFavoriteRooms } = favoritesPageSlice.actions;

const FavoritesPageReducer = favoritesPageSlice.reducer;
export default FavoritesPageReducer;
