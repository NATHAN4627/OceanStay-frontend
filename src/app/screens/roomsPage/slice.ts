import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Room, RoomCatalog } from "../../../lib/types";

interface RoomsPageState {
  catalog: RoomCatalog;
  detail: Room | null;
  revision: number;
}

const initialState: RoomsPageState = {
  catalog: { rooms: [], hasNext: false },
  detail: null,
  revision: 0,
};

const roomsPageSlice = createSlice({
  name: "roomsPage",
  initialState,
  reducers: {
    setCatalog: (state, action: PayloadAction<RoomCatalog>) => {
      state.catalog = action.payload;
    },
    setRoom: (state, action: PayloadAction<Room | null>) => {
      state.detail = action.payload;
    },
    invalidateRooms: (state) => {
      state.revision += 1;
    },
  },
});

export const { setCatalog, setRoom, invalidateRooms } = roomsPageSlice.actions;

const RoomsPageReducer = roomsPageSlice.reducer;
export default RoomsPageReducer;
