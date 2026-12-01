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
  failedRequest,
  loadingRequest,
  readyRequest,
} from "../../../lib/requestState";
import {
  roomTypes,
  type RoomCatalog,
  type RoomOrder,
  type RoomType,
} from "../../../lib/types";
import { EmptyState } from "../../components/common/EmptyState";
import { Pager } from "../../components/common/Pager";
import { RequestMessage } from "../../components/common/RequestMessage";
import { RoomGrid } from "../../components/rooms";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { useFavorites } from "../../hooks/useFavorites";
import { errorMessage } from "../../services/api";
import RoomService from "../../services/RoomService";
import { selectCatalog, selectRoomsRevision } from "./selector";
import { setCatalog } from "./slice";

const roomService = new RoomService();

const sortOptions = {
  createdAt: "Newest",
  roomPrice: "Price: low to high",
  roomNumber: "Room number",
};
const pageSize = 9;
const emptyCatalog: RoomCatalog = { rooms: [], hasNext: false };

export function RoomsList() {
  const history = useHistory();
  const { pathname, search } = useLocation();
  const query = new URLSearchParams(search);
  const requestedType = query.get("roomType") ?? "";
  const roomType = Object.hasOwn(roomTypes, requestedType)
    ? (requestedType as RoomType)
    : undefined;
  const requestedSort = query.get("order") ?? "createdAt";
  const order = Object.hasOwn(sortOptions, requestedSort)
    ? (requestedSort as RoomOrder)
    : "createdAt";
  const requestedGuests = Number(query.get("guests"));
  const guests =
    Number.isInteger(requestedGuests) &&
    requestedGuests >= 1 &&
    requestedGuests <= 8
      ? requestedGuests
      : 0;
  const requestedPage = Number(query.get("page"));
  const page =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;
  const checkIn = query.get("checkInDate");
  const checkOut = query.get("checkOutDate");
  const catalog = useAppSelector(selectCatalog);
  const revision = useAppSelector(selectRoomsRevision);
  const dispatch = useAppDispatch();
  const { favorites, onFavorite } = useFavorites();
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    dispatch(setCatalog(loadingRequest(emptyCatalog)));
    roomService
      .getCatalog({ order, roomType, page, limit: pageSize }, guests)
      .then((catalog) => {
        if (!signal.aborted) dispatch(setCatalog(readyRequest(catalog)));
      })
      .catch((error) => {
        if (!signal.aborted) {
          dispatch(
            setCatalog(failedRequest(emptyCatalog, errorMessage(error))),
          );
        }
      });

    return () => controller.abort();
  }, [attempt, dispatch, guests, order, page, revision, roomType]);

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
          {Array.from({ length: 8 }, (_, index) => index + 1).map((amount) => (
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
        {catalog.status === "ready" && (
          <span aria-live="polite">
            {catalog.data.rooms.length}{" "}
            {catalog.data.rooms.length === 1 ? "room" : "rooms"}
          </span>
        )}
        {checkIn && checkOut && (
          <span>
            <CalendarMonthOutlinedIcon style={{ fontSize: 16 }} />{" "}
            {displayDate(checkIn)} – {displayDate(checkOut)}
          </span>
        )}
      </div>
      {catalog.status !== "ready" ? (
        <RequestMessage
          error={catalog.error}
          onRetry={() => setAttempt((current) => current + 1)}
        />
      ) : (
        <>
          {catalog.data.rooms.length ? (
            <RoomGrid
              rooms={catalog.data.rooms}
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
            hasNext={catalog.data.hasNext}
            onChange={(next) =>
              updateFilter("page", next === 1 ? "" : String(next))
            }
          />
        </>
      )}
    </div>
  );
}
