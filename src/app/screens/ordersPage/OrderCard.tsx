import { CalendarMonthOutlinedIcon } from "../../components/icons";
import { displayDate, won } from "../../../lib/booking";
import { roomTypes, type Order } from "../../../lib/types";

export function OrderCard({ order }: { order: Order }) {
  const { roomName, roomNumber, roomType } = order.orderRoomInfo;
  const dates =
    order.checkInDate && order.checkOutDate
      ? `${displayDate(order.checkInDate)} – ${displayDate(order.checkOutDate)}`
      : "Stay dates unavailable";

  return (
    <article className="order-card">
      <div>
        <span className="eyebrow">ROOM {roomNumber}</span>
        <h2>{roomName}</h2>
        <p>{roomTypes[roomType]}</p>
      </div>
      <div>
        <span>
          <CalendarMonthOutlinedIcon style={{ fontSize: 17 }} /> {dates}
        </span>
        <strong>{won.format(order.amount)}</strong>
      </div>
    </article>
  );
}
