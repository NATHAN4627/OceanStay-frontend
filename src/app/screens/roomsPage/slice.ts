import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  initialRequest,
  loadingRequest,
  type RequestState,
} from "../../../lib/requestState";
import type { Room, RoomCatalog } from "../../../lib/types";

interface RoomsPageState {
  catalog: RequestState<RoomCatalog>;
  detail: RequestState<Room | null>;
  detailId: string;
  revision: number;
}

const initialState: RoomsPageState = {
  catalog: initialRequest({ rooms: [], hasNext: false }),
  detail: initialRequest(null),
  detailId: "",
  revision: 0,
};

const roomsPageSlice = createSlice({
  name: "roomsPage",
  initialState,
  reducers: {
    setCatalog: (state, action: PayloadAction<RequestState<RoomCatalog>>) => {
      state.catalog = action.payload;
    },
    setRoomLoading: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      const room = state.detail.data?._id === id ? state.detail.data : null;
      state.detailId = id;
      state.detail = loadingRequest(room);
    },
    setRoom: (state, action: PayloadAction<RequestState<Room | null>>) => {
      state.detail = action.payload;
    },
    invalidateRooms: (state) => {
      state.revision += 1;
    },
  },
});

export const { setCatalog, setRoomLoading, setRoom, invalidateRooms } =
  roomsPageSlice.actions;

const RoomsPageReducer = roomsPageSlice.reducer;
export default RoomsPageReducer;
