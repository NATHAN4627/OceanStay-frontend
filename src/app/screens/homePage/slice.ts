import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Room } from "../../../lib/types";

interface HomePageState {
  rooms: Room[];
}

const initialState: HomePageState = {
  rooms: [],
};

const homePageSlice = createSlice({
  name: "homePage",
  initialState,
  reducers: {
    setRooms: (state, action: PayloadAction<Room[]>) => {
      state.rooms = action.payload;
    },
  },
});

export const { setRooms } = homePageSlice.actions;

const HomePageReducer = homePageSlice.reducer;
export default HomePageReducer;
