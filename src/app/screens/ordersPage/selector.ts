import type { RootState } from "../../store";

export const selectOrders = (state: RootState) => state.ordersPage.orders;
export const selectOrdersMemberId = (state: RootState) =>
  state.ordersPage.memberId;
