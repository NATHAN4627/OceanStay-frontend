import { apiBase } from "./config";
import type { Room } from "./types";

export const roomPlaceholder = "/images/coast.jpg";

export function assetUrl(path?: string) {
  if (!path) return undefined;
  const relative = path.replace(/^\/+/, "");
  if (relative.startsWith("uploads/")) return `${apiBase}/${relative}`;
  if (path.startsWith("/images/") || /^https?:\/\//i.test(path)) return path;
  return undefined;
}

export const roomImage = (room: Room) =>
  assetUrl(room.roomImages?.[0]) ?? roomPlaceholder;

export function imageAllowed(file: File) {
  return (
    ["image/jpeg", "image/png"].includes(file.type) &&
    file.size <= 2 * 1024 * 1024
  );
}
