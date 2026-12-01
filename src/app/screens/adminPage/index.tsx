import { useEffect, useState } from "react";
import { useStore } from "react-redux";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import MenuItem from "@mui/material/MenuItem";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import TextField from "@mui/material/TextField";
import {
  AddIcon,
  BedOutlinedIcon,
  DeleteOutlineIcon,
  ShieldOutlinedIcon,
} from "../../components/icons";
import { won } from "../../../lib/booking";
import {
  failedRequest,
  loadingRequest,
  readyRequest,
} from "../../../lib/requestState";
import type {
  Member,
  MemberStatus,
  Room,
  RoomFields,
} from "../../../lib/types";
import { SignInRequired } from "../../components/auth/SignInRequired";
import { EmptyState } from "../../components/common/EmptyState";
import { Pager } from "../../components/common/Pager";
import { RequestMessage } from "../../components/common/RequestMessage";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { useGlobals } from "../../hooks/useGlobals";
import AdminService from "../../services/AdminService";
import { errorMessage } from "../../services/api";
import RoomService from "../../services/RoomService";
import type { RootState } from "../../store";
import { selectRoomsRevision } from "../roomsPage/selector";
import { invalidateRooms } from "../roomsPage/slice";
import { RoomEditor } from "./RoomEditor";
import { selectAdminMembers, selectAdminRooms } from "./selector";
import { setAdminMembers, setAdminRooms } from "./slice";

const adminService = new AdminService();
const roomService = new RoomService();

const memberStatusLabels: Record<MemberStatus, string> = {
  ACTIVE: "Active",
  BLOCK: "Blocked",
  DELETE: "Deleted",
};
const pageSize = 10;

export function AdminPage() {
  const { authMember, checkingSession } = useGlobals();

  return (
    <div className="container page-section">
      <div className="eyebrow">
        <ShieldOutlinedIcon style={{ fontSize: 17 }} /> ADMIN
      </div>
      <h1>Resort management.</h1>
      <p className="page-intro">Manage the room catalog and member statuses.</p>
      {checkingSession ? (
        <RequestMessage />
      ) : !authMember ? (
        <SignInRequired />
      ) : authMember.memberType === "ADMIN" ? (
        <AdminPanel key={authMember._id} />
      ) : (
        <EmptyState
          icon={<ShieldOutlinedIcon style={{ fontSize: 29 }} />}
          title="Admin access required"
          text="Use an administrator account to manage the resort."
        />
      )}
    </div>
  );
}

function AdminPanel() {
  const dispatch = useAppDispatch();
  const store = useStore<RootState>();
  const rooms = useAppSelector(selectAdminRooms);
  const members = useAppSelector(selectAdminMembers);
  const revision = useAppSelector(selectRoomsRevision);
  const [tab, setTab] = useState(0);
  const [roomPage, setRoomPage] = useState(1);
  const [memberPage, setMemberPage] = useState(1);
  const [attempt, setAttempt] = useState(0);
  const [editing, setEditing] = useState<Room | null | undefined>(undefined);
  const [deleting, setDeleting] = useState<Room | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (tab !== 0) return;
    const controller = new AbortController();
    const { signal } = controller;
    const pending = loadingRequest<Room[]>([]);

    dispatch(setAdminRooms(pending));
    const isCurrentRequest = () =>
      !signal.aborted && selectAdminRooms(store.getState()) === pending;

    roomService
      .getRooms({ page: roomPage, limit: pageSize, order: "createdAt" })
      .then((rooms) => {
        if (isCurrentRequest()) dispatch(setAdminRooms(readyRequest(rooms)));
      })
      .catch((error) => {
        if (isCurrentRequest()) {
          dispatch(setAdminRooms(failedRequest([], errorMessage(error))));
        }
      });

    return () => controller.abort();
  }, [attempt, dispatch, revision, roomPage, store, tab]);

  useEffect(() => {
    if (tab !== 1) return;
    const controller = new AbortController();
    const { signal } = controller;
    const pending = loadingRequest<Member[]>([]);

    dispatch(setAdminMembers(pending));
    const isCurrentRequest = () =>
      !signal.aborted && selectAdminMembers(store.getState()) === pending;

    adminService
      .getMembers({ page: memberPage, limit: pageSize }, signal)
      .then((members) => {
        if (isCurrentRequest())
          dispatch(setAdminMembers(readyRequest(members)));
      })
      .catch((error) => {
        if (isCurrentRequest()) {
          dispatch(setAdminMembers(failedRequest([], errorMessage(error))));
        }
      });

    return () => controller.abort();
  }, [attempt, dispatch, memberPage, store, tab]);

  async function saveRoom(fields: RoomFields, images: File[]) {
    if (editing) await roomService.updateRoom(editing._id, fields);
    else {
      await roomService.createRoom(fields, images);
      setRoomPage(1);
    }
    setEditing(undefined);
    dispatch(invalidateRooms());
  }

  async function deleteRoom(room: Room) {
    setBusy(true);
    setError("");
    try {
      await roomService.deleteRoom(room._id);
      if (rooms.data.length === 1 && roomPage > 1) setRoomPage(roomPage - 1);
      setDeleting(null);
      dispatch(invalidateRooms());
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  async function changeStatus(id: string, status: MemberStatus) {
    setBusy(true);
    setError("");
    try {
      await adminService.updateMemberStatus(id, status);
      setAttempt((current) => current + 1);
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Tabs
        value={tab}
        onChange={(_, value: number) => {
          setError("");
          setTab(value);
        }}
        aria-label="Admin sections"
      >
        <Tab
          id="admin-tab-0"
          aria-controls="admin-panel-0"
          label="Rooms"
          disabled={busy}
        />
        <Tab
          id="admin-tab-1"
          aria-controls="admin-panel-1"
          label="Members"
          disabled={busy}
        />
      </Tabs>
      {error && !deleting && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}
      <div
        className="admin-panel"
        role="tabpanel"
        id={`admin-panel-${tab}`}
        aria-labelledby={`admin-tab-${tab}`}
      >
        {tab === 0 ? (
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
            {rooms.status !== "ready" ? (
              <RequestMessage
                error={rooms.error}
                onRetry={() => setAttempt((current) => current + 1)}
              />
            ) : (
              <>
                {!rooms.data.length && (
                  <EmptyState
                    icon={<BedOutlinedIcon style={{ fontSize: 29 }} />}
                    title="No rooms on this page"
                    text="Add a room to put it in the catalog."
                  />
                )}
                {rooms.data.map((room) => (
                  <article className="admin-row" key={room._id}>
                    <div>
                      <strong>
                        {room.roomNumber} · {room.roomName}
                      </strong>
                      <small>
                        {won.format(room.roomPrice)} ·{" "}
                        {room.roomStatus === "AVAILABLE" ? "Available" : "Sold"}
                      </small>
                    </div>
                    <div className="admin-row-actions">
                      <Button
                        variant="outlined"
                        onClick={() => setEditing(room)}
                      >
                        Edit
                      </Button>
                      <Button
                        color="error"
                        onClick={() => {
                          setError("");
                          setDeleting(room);
                        }}
                        startIcon={
                          <DeleteOutlineIcon style={{ fontSize: 16 }} />
                        }
                      >
                        Delete
                      </Button>
                    </div>
                  </article>
                ))}
                <Pager
                  page={roomPage}
                  hasNext={rooms.data.length === pageSize}
                  onChange={setRoomPage}
                />
              </>
            )}
          </>
        ) : members.status !== "ready" ? (
          <RequestMessage
            error={members.error}
            onRetry={() => setAttempt((current) => current + 1)}
          />
        ) : (
          <>
            {!members.data.length && (
              <p className="muted">No members on this page.</p>
            )}
            {members.data.map((entry) => (
              <article className="admin-row" key={entry._id}>
                <div>
                  <strong>{entry.memberNick}</strong>
                  {entry.memberPhone && <small>{entry.memberPhone}</small>}
                </div>
                <TextField
                  select
                  size="small"
                  label="Status"
                  disabled={busy}
                  value={entry.memberStatus}
                  onChange={(event) => {
                    void changeStatus(
                      entry._id,
                      event.target.value as MemberStatus,
                    );
                  }}
                >
                  {Object.entries(memberStatusLabels).map(([key, label]) => (
                    <MenuItem key={key} value={key}>
                      {label}
                    </MenuItem>
                  ))}
                </TextField>
              </article>
            ))}
            <Pager
              page={memberPage}
              hasNext={members.data.length === pageSize}
              onChange={setMemberPage}
            />
          </>
        )}
      </div>
      {editing !== undefined && (
        <RoomEditor
          room={editing}
          onClose={() => setEditing(undefined)}
          onSave={saveRoom}
        />
      )}
      <Dialog
        open={Boolean(deleting)}
        onClose={busy ? undefined : () => setDeleting(null)}
        aria-labelledby="delete-title"
      >
        <DialogTitle id="delete-title">
          Delete {deleting?.roomName}?
        </DialogTitle>
        <DialogContent>
          This removes the room from the catalog.
          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            disabled={busy}
            onClick={() => {
              setDeleting(null);
              setError("");
            }}
          >
            Cancel
          </Button>
          <Button
            disabled={busy}
            variant="contained"
            color="error"
            onClick={() => {
              if (deleting) void deleteRoom(deleting);
            }}
          >
            Delete room
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
