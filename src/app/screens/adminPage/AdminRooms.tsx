import { useEffect, useState } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { won } from "../../../lib/booking";
import {
  roomStatusLabels,
  type Room,
  type RoomUpdateFields,
} from "../../../lib/types";
import { EmptyState } from "../../components/common/EmptyState";
import { Pager } from "../../components/common/Pager";
import { RequestMessage } from "../../components/common/RequestMessage";
import {
  AddIcon,
  BedOutlinedIcon,
  DeleteOutlineIcon,
} from "../../components/icons";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { errorMessage } from "../../services/api";
import RoomService from "../../services/RoomService";
import { selectRoomsRevision } from "../roomsPage/selector";
import { invalidateRooms } from "../roomsPage/slice";
import { RoomEditor } from "./RoomEditor";
import { selectAdminRooms } from "./selector";
import { setAdminRooms } from "./slice";

const roomService = new RoomService();

interface AdminRoomsProps {
  page: number;
  limit: number;
  onPageChange: (page: number) => void;
}

export function AdminRooms({ page, limit, onPageChange }: AdminRoomsProps) {
  const dispatch = useAppDispatch();
  const rooms = useAppSelector(selectAdminRooms);
  const revision = useAppSelector(selectRoomsRevision);
  const [editing, setEditing] = useState<Room | null>();
  const [deleting, setDeleting] = useState<Room | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const ready = !loading && !loadError;

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError("");

    roomService
      .getRooms({ page, limit, order: "createdAt" })
      .then((data) => {
        if (active) dispatch(setAdminRooms(data));
      })
      .catch((error) => {
        if (active) setLoadError(errorMessage(error));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [dispatch, limit, page, revision]);

  function reloadRooms() {
    dispatch(invalidateRooms());
  }

  async function saveRoom(fields: RoomUpdateFields, images: File[]) {
    if (editing) {
      await roomService.updateRoom(editing._id, fields);
    } else {
      await roomService.createRoom(fields, images);
      onPageChange(1);
    }
    setEditing(undefined);
    reloadRooms();
  }

  async function deleteRoom() {
    if (!deleting || busy) return;
    setBusy(true);
    setError("");

    try {
      await roomService.deleteRoom(deleting._id);
      if (rooms.length === 1 && page > 1) onPageChange(page - 1);
      setDeleting(null);
      reloadRooms();
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  function closeDelete() {
    setDeleting(null);
    setError("");
  }

  return (
    <>
      <div className="admin-actions">
        <Button
          variant="contained"
          startIcon={<AddIcon style={{ fontSize: 17 }} />}
          onClick={() => setEditing(null)}
        >
          Add room
        </Button>
      </div>
      {!ready && (
        <RequestMessage error={loadError} onRetry={reloadRooms} />
      )}
      {ready && rooms.length === 0 && (
        <EmptyState
          icon={<BedOutlinedIcon style={{ fontSize: 29 }} />}
          title="No rooms on this page"
          text="Add a room to put it in the catalog."
        />
      )}
      {ready && rooms.map((room) => (
        <article className="admin-row" key={room._id}>
          <div>
            <strong>
              {room.roomNumber} · {room.roomName}
            </strong>
            <small>
              {won.format(room.roomPrice)} · {roomStatusLabels[room.roomStatus]}
            </small>
          </div>
          <div className="admin-row-actions">
            <Button variant="outlined" onClick={() => setEditing(room)}>
              Edit
            </Button>
            <Button
              color="error"
              onClick={() => setDeleting(room)}
              startIcon={<DeleteOutlineIcon style={{ fontSize: 16 }} />}
            >
              Delete
            </Button>
          </div>
        </article>
      ))}
      {ready && (
        <Pager
          page={page}
          hasNext={rooms.length === limit}
          onChange={onPageChange}
        />
      )}
      {editing !== undefined && (
        <RoomEditor
          room={editing}
          onClose={() => setEditing(undefined)}
          onSave={saveRoom}
        />
      )}
      <Dialog
        open={Boolean(deleting)}
        onClose={busy ? undefined : closeDelete}
        aria-labelledby="delete-title"
      >
        <DialogTitle id="delete-title">
          Delete {deleting?.roomName}?
        </DialogTitle>
        <DialogContent>
          {deleting && <p>Status: {roomStatusLabels[deleting.roomStatus]}</p>}
          This removes the room from the catalog.
          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button disabled={busy} onClick={closeDelete}>
            Cancel
          </Button>
          <Button
            disabled={busy}
            variant="contained"
            color="error"
            onClick={deleteRoom}
          >
            Delete room
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
