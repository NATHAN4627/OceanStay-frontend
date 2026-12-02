import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Member, Room } from "../../../lib/types";

interface AdminPageState {
  rooms: Room[];
  members: Member[];
}

const initialState: AdminPageState = {
  rooms: [],
  members: [],
};

const adminPageSlice = createSlice({
  name: "adminPage",
  initialState,
  reducers: {
    setAdminRooms: (state, action: PayloadAction<Room[]>) => {
      state.rooms = action.payload;
    },
    setAdminMembers: (state, action: PayloadAction<Member[]>) => {
      state.members = action.payload;
    },
    clearAdmin: () => initialState,
  },
});

export const { setAdminRooms, setAdminMembers, clearAdmin } =
  adminPageSlice.actions;

const AdminPageReducer = adminPageSlice.reducer;
export default AdminPageReducer;
