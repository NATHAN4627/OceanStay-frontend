import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Order } from "../../../lib/types";

interface OrdersPageState {
  orders: Order[];
  memberId: string;
}

const initialState: OrdersPageState = {
  orders: [],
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
