import type { StayDates } from "./types";

export const emptyDates: StayDates = { checkInDate: "", checkOutDate: "" };

export const won = new Intl.NumberFormat("ko-KR", {
  style: "currency",
  currency: "KRW",
});

const shortDate = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export function displayDate(date?: string) {
  if (!date) return "—";
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? "—" : shortDate.format(parsed);
}

export function validDates(
  { checkInDate, checkOutDate }: StayDates,
  optional = false,
) {
  if (optional && !checkInDate && !checkOutDate) return true;
  return (
    isCalendarDate(checkInDate) &&
    isCalendarDate(checkOutDate) &&
    checkInDate < checkOutDate
  );
}

function isCalendarDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return (
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}
