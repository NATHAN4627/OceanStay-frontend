import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { initialRequest, type RequestState } from "../../../lib/requestState";
import type { Order } from "../../../lib/types";

interface OrdersPageState {
  orders: RequestState<Order[]>;
  memberId: string;
}

const initialState: OrdersPageState = {
  orders: initialRequest([]),
  memberId: "",
};

const ordersPageSlice = createSlice({
  name: "ordersPage",
  initialState,
  reducers: {
    setOrders: (state, action: PayloadAction<OrdersPageState>) => {
      state.orders = action.payload.orders;
      state.memberId = action.payload.memberId;
    },
    clearOrders: () => initialState,
  },
});

export const { setOrders, clearOrders } = ordersPageSlice.actions;

const OrdersPageReducer = ordersPageSlice.reducer;
export default OrdersPageReducer;
