import { apiBase } from "../../lib/config";
import type { Order, StayDates } from "../../lib/types";
import axios, { normalizeApiError } from "./api";

class OrderService {
  private readonly path: string;

  constructor() {
    this.path = apiBase;
  }

  public async getOrders(signal?: AbortSignal): Promise<Order[]> {
    try {
      const url = `${this.path}/orders`;
      const result = await axios.get<Order[]>(url, { signal });
      return result.data;
    } catch (error) {
      throw normalizeApiError(error, true);
    }
  }

  public async buyRoom(id: string, dates: StayDates): Promise<Order> {
    try {
      const url = `${this.path}/order/room/${encodeURIComponent(id)}`;
      const result = await axios.post<Order>(url, dates);
      return result.data;
    } catch (error) {
      throw normalizeApiError(error, true);
    }
  }
}

export default OrderService;
