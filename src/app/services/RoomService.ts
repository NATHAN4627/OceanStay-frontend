import { apiBase } from "../../lib/config";
import type { Room, RoomCatalog, RoomFields, RoomQuery } from "../../lib/types";
import axios, { ApiError, normalizeApiError } from "./api";

class RoomService {
  private readonly path: string;

  constructor() {
    this.path = apiBase;
  }

  public async getRooms(input: RoomQuery): Promise<Room[]> {
    try {
      const query = new URLSearchParams({
        order: input.order,
        page: String(input.page),
        limit: String(input.limit),
      });
      if (input.roomType) query.set("roomType", input.roomType);

      const url = `${this.path}/room/all?${query}`;

      const result = await axios.get(url);

      return result.data;
    } catch (error) {
      throw normalizeApiError(error);
    }
  }

  public async getCatalog(
    query: RoomQuery,
    guests: number,
  ): Promise<RoomCatalog> {
    try {
      if (!guests) {
        const rooms = await this.getRooms(query);
        return { rooms, hasNext: rooms.length === query.limit };
      }

      // Capacity is filtered before paginating because the API only filters by room type.
      const start = (query.page - 1) * query.limit;
      const stop = start + query.limit;
      const matches: Room[] = [];
      const batchSize = 30;

      for (let page = 1; matches.length <= stop; page++) {
        const rooms = await this.getRooms({ ...query, page, limit: batchSize });
        matches.push(...rooms.filter((room) => room.roomMaxGuests >= guests));
        if (rooms.length < batchSize) break;
      }

      return {
        rooms: matches.slice(start, stop),
        hasNext: matches.length > stop,
      };
    } catch (error) {
      throw normalizeApiError(error);
    }
  }

  public async getRoom(id: string, signal?: AbortSignal): Promise<Room | null> {
    try {
      const url = `${this.path}/room/${encodeURIComponent(id)}`;
      const result = await axios.get<Room>(url, { signal });
      return result.data;
    } catch (error) {
      const apiError = normalizeApiError(error);
      if (apiError instanceof ApiError && apiError.status === 404) return null;
      throw apiError;
    }
  }

  public async getFavoriteRooms(
    ids: string[],
    signal: AbortSignal,
  ): Promise<Room[]> {
    try {
      const rooms = await Promise.all(
        ids.map((id) => this.getRoom(id, signal)),
      );
      return rooms.filter((room): room is Room => room !== null);
    } catch (error) {
      throw normalizeApiError(error);
    }
  }

  public async createRoom(fields: RoomFields, images: File[]): Promise<Room> {
    try {
      const url = `${this.path}/admin/room/create`;
      const form = new FormData();

      for (const [key, value] of Object.entries(fields)) {
        if (value !== undefined) form.append(key, String(value));
      }
      for (const image of images) form.append("roomImages", image);

      const result = await axios.post<Room>(url, form);
      return result.data;
    } catch (error) {
      throw normalizeApiError(error, true);
    }
  }

  public async updateRoom(id: string, fields: RoomFields): Promise<Room> {
    try {
      const url = `${this.path}/admin/room/update/${encodeURIComponent(id)}`;
      const result = await axios.post<Room>(url, fields);
      return result.data;
    } catch (error) {
      throw normalizeApiError(error, true);
    }
  }

  public async deleteRoom(id: string): Promise<boolean> {
    try {
      const url = `${this.path}/admin/room/delete/${encodeURIComponent(id)}`;
      const result = await axios.post<boolean>(url, {});
      return result.data;
    } catch (error) {
      throw normalizeApiError(error, true);
    }
  }
}

export default RoomService;
