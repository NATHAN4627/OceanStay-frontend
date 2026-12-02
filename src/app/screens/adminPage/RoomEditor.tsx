import { useState, type FormEvent } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import { imageAllowed } from "../../../lib/images";
import {
  roomStatusLabels,
  roomTypes,
  type Room,
  type RoomType,
  type RoomUpdateFields,
} from "../../../lib/types";
import { errorMessage } from "../../services/api";

export function RoomEditor({
  room,
  onClose,
  onSave,
}: {
  room: Room | null;
  onClose: () => void;
  onSave: (fields: RoomUpdateFields, images: File[]) => Promise<void>;
}) {
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    const form = new FormData(event.currentTarget);
    const roomNumber = String(form.get("roomNumber")).trim();
    const roomName = String(form.get("roomName")).trim();
    const roomPrice = Number(form.get("roomPrice"));
    const roomMaxGuests = Number(form.get("roomMaxGuests"));
    if (
      !roomNumber ||
      !roomName ||
      !Number.isFinite(roomPrice) ||
      roomPrice <= 0 ||
      !Number.isInteger(roomMaxGuests) ||
      roomMaxGuests < 2
    ) {
      setError("Enter a room number, name, price, and capacity of at least 2.");
      return;
    }
    const selected = form
      .getAll("roomImages")
      .filter((entry): entry is File => entry instanceof File && !!entry.name);
    if (selected.length > 4 || selected.some((file) => !imageAllowed(file))) {
      setError("Choose up to 4 JPEG or PNG images, 2 MB each.");
      return;
    }

    const fields: RoomUpdateFields = {
      roomNumber,
      roomName,
      roomDesc: String(form.get("roomDesc") ?? "").trim(),
      roomPrice,
      roomMaxGuests,
      roomType: form.get("roomType") as RoomType,
    };
    const roomStatus = form.get("roomStatus");
    if (
      room &&
      roomStatus !== room.roomStatus &&
      (roomStatus === "AVAILABLE" || roomStatus === "SOLD")
    ) {
      fields.roomStatus = roomStatus;
    }

    setError("");
    setSaving(true);
    try {
      await onSave(fields, selected);
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog
      open
      onClose={saving ? undefined : onClose}
      fullWidth
      maxWidth="sm"
      aria-labelledby="room-editor-title"
    >
      <DialogTitle id="room-editor-title">
        {room ? "Edit room" : "Create room"}
      </DialogTitle>
      <DialogContent>
        <form className="form-stack" onSubmit={submit} id="room-editor">
          <div className="editor-pair">
            <TextField
              required
              label="Room number"
              name="roomNumber"
              defaultValue={room?.roomNumber}
            />
            <TextField
              required
              label="Room name"
              name="roomName"
              defaultValue={room?.roomName}
            />
          </div>
          <div className="editor-pair">
            <TextField
              label="Room type"
              name="roomType"
              select
              defaultValue={room?.roomType ?? "ONE_DOUBLE"}
            >
              {Object.entries(roomTypes).map(([key, label]) => (
                <MenuItem key={key} value={key}>
                  {label}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label="Status"
              name="roomStatus"
              select
              defaultValue={room?.roomStatus ?? "AVAILABLE"}
              disabled={!room || saving}
            >
              {Object.entries(roomStatusLabels).map(([value, label]) => (
                <MenuItem key={value} value={value}>
                  {label}
                </MenuItem>
              ))}
            </TextField>
          </div>
          <div className="editor-pair">
            <TextField
              required
              label="Maximum guests"
              name="roomMaxGuests"
              type="number"
              defaultValue={room?.roomMaxGuests ?? 2}
              slotProps={{ htmlInput: { min: 2 } }}
            />
            <TextField
              required
              label="Price (KRW)"
              name="roomPrice"
              type="number"
              defaultValue={room?.roomPrice}
              slotProps={{ htmlInput: { min: 1 } }}
            />
          </div>
          <TextField
            label="Description"
            name="roomDesc"
            multiline
            minRows={3}
            defaultValue={room?.roomDesc}
          />
          {!room && (
            <label className="editor-upload">
              Room photos{" "}
              <input
                type="file"
                name="roomImages"
                multiple
                accept="image/jpeg,image/png"
              />
            </label>
          )}
          {error && <Alert severity="error">{error}</Alert>}
        </form>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={saving}>
          Cancel
        </Button>
        <Button
          type="submit"
          form="room-editor"
          variant="contained"
          disabled={saving}
        >
          Save room
        </Button>
      </DialogActions>
    </Dialog>
  );
}
