import { useState, type MouseEvent } from "react";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Popover from "@mui/material/Popover";
import TextField from "@mui/material/TextField";
import {
  AddIcon,
  CalendarMonthOutlinedIcon,
  GroupsOutlinedIcon,
  KeyboardArrowDownIcon,
  RemoveIcon,
  SearchIcon,
} from "../../components/icons";
import { useHistory } from "react-router-dom";
import { displayDate, emptyDates, validDates } from "../../../lib/booking";
import type { StayDates } from "../../../lib/types";

type Field = keyof StayDates | "guests";
const dateFields = [
  { key: "checkInDate", label: "Check in" },
  { key: "checkOutDate", label: "Check out" },
] as const;

export function StaySearch() {
  const history = useHistory();
  const [dates, setDates] = useState(emptyDates);
  const [guests, setGuests] = useState(2);
  const [popover, setPopover] = useState<{
    field: Field;
    anchor: HTMLElement;
  } | null>(null);
  const [error, setError] = useState("");

  function openField(field: Field, event: MouseEvent<HTMLButtonElement>) {
    setPopover({ field, anchor: event.currentTarget });
  }

  function findRooms() {
    if (!validDates(dates, true)) {
      setError("Choose check-in and check-out dates in order.");
      return;
    }

    const query = new URLSearchParams({ guests: String(guests) });
    if (dates.checkInDate) {
      query.set("checkInDate", dates.checkInDate);
      query.set("checkOutDate", dates.checkOutDate);
    }
    history.push({ pathname: "/rooms", search: `?${query}` });
  }

  const activeDate = dateFields.find(({ key }) => key === popover?.field);

  return (
    <div className="stay-search" aria-label="Find a room">
      {dateFields.map(({ key, label }) => (
        <button
          className="search-field"
          type="button"
          key={key}
          onClick={(event) => openField(key, event)}
          aria-haspopup="dialog"
          aria-expanded={popover?.field === key}
        >
          <CalendarMonthOutlinedIcon style={{ fontSize: 21 }} />
          <span>
            <strong>{label}</strong>
            <small>{dates[key] ? displayDate(dates[key]) : "Add date"}</small>
          </span>
          <KeyboardArrowDownIcon
            className="search-chevron"
            style={{ fontSize: 15 }}
          />
        </button>
      ))}
      <button
        className="search-field search-guests"
        type="button"
        onClick={(event) => openField("guests", event)}
        aria-haspopup="dialog"
        aria-expanded={popover?.field === "guests"}
      >
        <GroupsOutlinedIcon style={{ fontSize: 21 }} />
        <span>
          <strong>Guests</strong>
          <small>
            {guests} {guests === 1 ? "guest" : "guests"}
          </small>
        </span>
        <KeyboardArrowDownIcon
          className="search-chevron"
          style={{ fontSize: 15 }}
        />
      </button>
      <Button
        variant="contained"
        className="search-submit"
        startIcon={<SearchIcon style={{ fontSize: 18 }} />}
        onClick={findRooms}
      >
        Find rooms
      </Button>
      {error && (
        <span role="alert" className="search-error">
          {error}
        </span>
      )}
      <Popover
        open={Boolean(popover)}
        anchorEl={popover?.anchor}
        onClose={() => setPopover(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        slotProps={{
          paper: {
            role: "dialog",
            "aria-label": activeDate?.label ?? "Guests",
          },
        }}
      >
        <div className="search-popover">
          {activeDate ? (
            <>
              <TextField
                autoFocus
                type="date"
                fullWidth
                label={activeDate.label}
                value={dates[activeDate.key]}
                onChange={(event) => {
                  setDates({ ...dates, [activeDate.key]: event.target.value });
                  setError("");
                }}
                slotProps={{ inputLabel: { shrink: true } }}
              />
              <Button fullWidth onClick={() => setPopover(null)}>
                Done
              </Button>
            </>
          ) : (
            <>
              <div className="guest-picker">
                <IconButton
                  onClick={() => setGuests(guests - 1)}
                  disabled={guests <= 1}
                  aria-label="Remove a guest"
                >
                  <RemoveIcon style={{ fontSize: 19 }} />
                </IconButton>
                <output aria-live="polite">{guests}</output>
                <IconButton
                  onClick={() => setGuests(guests + 1)}
                  disabled={guests >= 8}
                  aria-label="Add a guest"
                >
                  <AddIcon style={{ fontSize: 19 }} />
                </IconButton>
              </div>
              <Button fullWidth onClick={() => setPopover(null)}>
                Done
              </Button>
            </>
          )}
        </div>
      </Popover>
    </div>
  );
}
