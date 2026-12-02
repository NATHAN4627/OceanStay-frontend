import { useState, type FormEvent } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import { ArrowForwardIcon } from "../../components/icons";
import { useLocation } from "react-router-dom";
import { displayDate, validDates, won } from "../../../lib/booking";
import type { Room, StayDates } from "../../../lib/types";
import { usePurchase } from "../../hooks/usePurchase";

export function PurchasePanel({ room }: { room: Room }) {
  const { search } = useLocation();
  const query = new URLSearchParams(search);
  const [dates, setDates] = useState<StayDates>({
    checkInDate: query.get("checkInDate") ?? "",
    checkOutDate: query.get("checkOutDate") ?? "",
  });
  const [confirm, setConfirm] = useState(false);
  const [invalidDate, setInvalidDate] = useState(false);
  const { authMember, checkingSession, openAuth, purchase, busy, error } =
    usePurchase();

  function preparePurchase(event: FormEvent) {
    event.preventDefault();
    if (!validDates(dates)) {
      setInvalidDate(true);
      return;
    }
    if (!authMember) openAuth();
    else setConfirm(true);
  }

  function changeDate(field: keyof StayDates, value: string) {
    setDates((current) => ({ ...current, [field]: value }));
    setInvalidDate(false);
  }

  return (
    <aside className="purchase-panel">
      <p className="purchase-label">Room price</p>
      <strong className="purchase-price">{won.format(room.roomPrice)}</strong>
      {room.roomStatus === "SOLD" ? (
        <Alert severity="info" className="purchase-info">
          This room has been sold.
        </Alert>
      ) : (
        <form className="form-stack" onSubmit={preparePurchase}>
          <TextField
            required
            type="date"
            label="Check in"
            value={dates.checkInDate}
            onChange={(event) => changeDate("checkInDate", event.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            required
            type="date"
            label="Check out"
            value={dates.checkOutDate}
            onChange={(event) => changeDate("checkOutDate", event.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          {invalidDate && (
            <Alert severity="error">Check-out must be after check-in.</Alert>
          )}
          <Button
            type="submit"
            variant="contained"
            disabled={checkingSession}
            endIcon={<ArrowForwardIcon style={{ fontSize: 18 }} />}
          >
            {authMember ? "Continue to purchase" : "Sign in to purchase"}
          </Button>
          <small className="muted">
            Demo purchase. No payment is collected.
          </small>
        </form>
      )}
      <Dialog
        open={confirm && Boolean(authMember)}
        onClose={busy ? undefined : () => setConfirm(false)}
        aria-labelledby="purchase-confirm"
      >
        <DialogTitle id="purchase-confirm">Confirm purchase</DialogTitle>
        <DialogContent>
          {room.roomName} · {displayDate(dates.checkInDate)} –{" "}
          {displayDate(dates.checkOutDate)} · {won.format(room.roomPrice)}
          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button disabled={busy} onClick={() => setConfirm(false)}>
            Back
          </Button>
          <Button
            onClick={() => {
              void purchase(room._id, dates);
            }}
            disabled={busy || room.roomStatus === "SOLD"}
            variant="contained"
          >
            Confirm purchase
          </Button>
        </DialogActions>
      </Dialog>
    </aside>
  );
}
