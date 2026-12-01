import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { initialRequest, type RequestState } from "../../../lib/requestState";
import type { Member, Room } from "../../../lib/types";

interface AdminPageState {
  rooms: RequestState<Room[]>;
  members: RequestState<Member[]>;
}

const initialState: AdminPageState = {
  rooms: initialRequest([]),
  members: initialRequest([]),
};

const adminPageSlice = createSlice({
  name: "adminPage",
  initialState,
  reducers: {
    setAdminRooms: (state, action: PayloadAction<RequestState<Room[]>>) => {
      state.rooms = action.payload;
    },
    setAdminMembers: (state, action: PayloadAction<RequestState<Member[]>>) => {
      state.members = action.payload;
    },
    clearAdmin: () => initialState,
  },
});

export const { setAdminRooms, setAdminMembers, clearAdmin } =
  adminPageSlice.actions;

const AdminPageReducer = adminPageSlice.reducer;
export default AdminPageReducer;
