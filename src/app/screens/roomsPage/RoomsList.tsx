import { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import {
  CalendarMonthOutlinedIcon,
  SearchIcon,
  WavesIcon,
} from "../../components/icons";
import { useHistory, useLocation } from "react-router-dom";
import { displayDate } from "../../../lib/booking";
import {
  roomTypes,
  type Room,
  type RoomCatalog,
  type RoomOrder,
  type RoomQuery,
  type RoomType,
} from "../../../lib/types";
import { EmptyState } from "../../components/common/EmptyState";
import { Pager } from "../../components/common/Pager";
import { RequestMessage } from "../../components/common/RequestMessage";
import { Rooms } from "../../components/rooms";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { useFavorites } from "../../hooks/useFavorites";
import { errorMessage } from "../../services/api";
import RoomService from "../../services/RoomService";
import { selectCatalog, selectRoomsRevision } from "./selector";
import { invalidateRooms, setCatalog } from "./slice";

const roomService = new RoomService();

const sortOptions = {
  createdAt: "Newest",
  roomPrice: "Price: low to high",
  roomNumber: "Room number",
};
const guestOptions = Array.from({ length: 8 }, (_, index) => index + 1);
const pageSize = 9;

export function RoomsList() {
  const history = useHistory();
  const { pathname, search } = useLocation();
  const query = new URLSearchParams(search);
  const { roomType, order, guests, page, checkIn, checkOut } =
    readRoomSearch(query);

  const catalog = useAppSelector(selectCatalog);
  const revision = useAppSelector(selectRoomsRevision);
  const dispatch = useAppDispatch();
  const { favorites, onFavorite } = useFavorites();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    loadRoomCatalog({ order, roomType, page, limit: pageSize }, guests)
      .then((catalog) => {
        if (active) dispatch(setCatalog(catalog));
      })
      .catch((error) => {
        if (active) setError(errorMessage(error));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [dispatch, guests, order, page, revision, roomType]);

  function updateFilter(key: string, value: string) {
    if (value) query.set(key, value);
    else query.delete(key);
    if (key !== "page") query.delete("page");
    const parameters = query.toString();
    history.replace({ pathname, search: parameters ? `?${parameters}` : "" });
  }

  return (
    <div className="container page-section">
      <div className="eyebrow">
        <WavesIcon style={{ fontSize: 19 }} /> ROOMS & SUITES
      </div>
      <h1>Stay by the sea.</h1>
      <p className="page-intro">
        Choose a room with the right amount of space for your stay.
      </p>
      <div className="catalog-filters">
        <TextField
          select
          label="Room type"
          value={roomType ?? ""}
          onChange={(event) => updateFilter("roomType", event.target.value)}
          slotProps={{
            inputLabel: { shrink: true },
            select: { displayEmpty: true },
          }}
        >
          <MenuItem value="">All room types</MenuItem>
          {Object.entries(roomTypes).map(([key, name]) => (
            <MenuItem value={key} key={key}>
              {name}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          label="Guests"
          value={guests ? String(guests) : ""}
          onChange={(event) => updateFilter("guests", event.target.value)}
          slotProps={{
            inputLabel: { shrink: true },
            select: { displayEmpty: true },
          }}
        >
          <MenuItem value="">Any group size</MenuItem>
          {guestOptions.map((amount) => (
            <MenuItem value={String(amount)} key={amount}>
              {amount}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          label="Sort by"
          value={order}
          onChange={(event) => updateFilter("order", event.target.value)}
        >
          {Object.entries(sortOptions).map(([key, label]) => (
            <MenuItem value={key} key={key}>
              {label}
            </MenuItem>
          ))}
        </TextField>
      </div>
      <div className="catalog-summary">
        {!loading && !error && (
          <span aria-live="polite">
            {catalog.rooms.length}{" "}
            {catalog.rooms.length === 1 ? "room" : "rooms"}
          </span>
        )}
        {checkIn && checkOut && (
          <span>
            <CalendarMonthOutlinedIcon style={{ fontSize: 16 }} />{" "}
            {displayDate(checkIn)} – {displayDate(checkOut)}
          </span>
        )}
      </div>
      {loading || error ? (
        <RequestMessage
          error={error}
          onRetry={() => dispatch(invalidateRooms())}
        />
      ) : (
        <>
          {catalog.rooms.length ? (
            <Rooms
              rooms={catalog.rooms}
              favorites={favorites}
              onFavorite={onFavorite}
              search={search.slice(1)}
            />
          ) : (
            <EmptyState
              icon={<SearchIcon style={{ fontSize: 28 }} />}
              title="No matching rooms"
              text="Try a different room type or group size."
              action={
                <Button
                  variant="outlined"
                  onClick={() => history.replace({ pathname, search: "" })}
                >
                  Clear filters
                </Button>
              }
            />
          )}
          <Pager
            page={page}
            hasNext={catalog.hasNext}
            onChange={(next) =>
              updateFilter("page", next === 1 ? "" : String(next))
            }
          />
        </>
      )}
    </div>
  );
}

function readRoomSearch(query: URLSearchParams) {
  const type = query.get("roomType") ?? "";
  const order = query.get("order") ?? "";
  const guests = Number(query.get("guests"));
  const page = Number(query.get("page"));

  return {
    roomType: Object.hasOwn(roomTypes, type) ? (type as RoomType) : undefined,
    order: Object.hasOwn(sortOptions, order)
      ? (order as RoomOrder)
      : "createdAt",
    guests: guestOptions.includes(guests) ? guests : 0,
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
    checkIn: query.get("checkInDate"),
    checkOut: query.get("checkOutDate"),
  };
}

async function loadRoomCatalog(
  query: RoomQuery,
  guests: number,
): Promise<RoomCatalog> {
  if (!guests) {
    const rooms = await roomService.getRooms(query);
    return { rooms, hasNext: rooms.length === query.limit };
  }

  // Apply guest capacity before paginating the matching rooms.
  const start = (query.page - 1) * query.limit;
  const end = start + query.limit;
  const matches: Room[] = [];
  const batchSize = 30;

  for (let page = 1; matches.length <= end; page++) {
    const rooms = await roomService.getRooms({
      ...query,
      page,
      limit: batchSize,
    });
    matches.push(...rooms.filter((room) => room.roomMaxGuests >= guests));
    if (rooms.length < batchSize) break;
  }

  return { rooms: matches.slice(start, end), hasNext: matches.length > end };
}
