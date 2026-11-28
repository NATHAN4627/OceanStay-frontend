import { useState, type FormEvent } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import MenuItem from '@mui/material/MenuItem';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import { BedDouble, Plus, Shield, Trash2 } from 'lucide-react';
import { imageAllowed, readImage, won } from '../../lib/demo';
import { roomTypes, type Member, type MemberStatus, type Room, type RoomType } from '../../lib/types';
import { EmptyState } from '../components/Rooms';

const memberStatusLabels: Record<MemberStatus, string> = { ACTIVE: 'Active', BLOCK: 'Blocked', DELETE: 'Deleted' };

function RoomEditor({ room, rooms, onClose, onSave }: { room: Room | null; rooms: Room[]; onClose: () => void; onSave: (room: Room) => void }) {
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const roomNumber = String(form.get('roomNumber')).trim();
    const roomName = String(form.get('roomName')).trim();
    const roomPrice = Number(form.get('roomPrice'));
    const roomMaxGuests = Number(form.get('roomMaxGuests'));
    if (!roomNumber || !roomName || !Number.isFinite(roomPrice) || roomPrice <= 0 || !Number.isInteger(roomMaxGuests) || roomMaxGuests < 2) {
      setError('Enter a room number, name, price, and capacity of at least 2.');
      return;
    }
    if (rooms.some((entry) => entry.roomNumber === roomNumber && entry._id !== room?._id)) {
      setError('That room number is already in use.');
      return;
    }
    const selected = form.getAll('roomImages').filter((entry): entry is File => entry instanceof File && !!entry.name);
    if (selected.length > 4 || selected.some((file) => !imageAllowed(file))) {
      setError('Choose up to 4 JPEG or PNG images, 2 MB each.');
      return;
    }

    setSaving(true);
    try {
      const roomImages = room?.roomImages ?? await Promise.all(selected.map(readImage));
      onSave({
        _id: room?._id ?? crypto.randomUUID(),
        roomNumber,
        roomName,
        roomDesc: String(form.get('roomDesc') ?? '').trim(),
        roomPrice,
        roomMaxGuests,
        roomType: form.get('roomType') as RoomType,
        roomStatus: room?.roomStatus ?? 'AVAILABLE',
        roomImages,
        createdAt: room?.createdAt ?? new Date().toISOString(),
      });
    } catch {
      setError('The selected images could not be opened.');
      setSaving(false);
    }
  }

  return (
    <Dialog open onClose={saving ? undefined : onClose} fullWidth maxWidth="sm" aria-labelledby="room-editor-title">
      <DialogTitle id="room-editor-title">{room ? 'Edit room' : 'Create room'}</DialogTitle>
      <DialogContent>
        <form className="form-stack" onSubmit={submit} id="room-editor">
          <div className="editor-pair">
            <TextField required label="Room number" name="roomNumber" defaultValue={room?.roomNumber} />
            <TextField required label="Room name" name="roomName" defaultValue={room?.roomName} />
          </div>
          <div className="editor-pair">
            <TextField label="Room type" name="roomType" select defaultValue={room?.roomType ?? 'ONE_DOUBLE'}>
              {Object.entries(roomTypes).map(([key, label]) => <MenuItem key={key} value={key}>{label}</MenuItem>)}
            </TextField>
            <TextField label="Status" value={room?.roomStatus === 'SOLD' ? 'Sold' : 'Available'} disabled />
          </div>
          <div className="editor-pair">
            <TextField required label="Maximum guests" name="roomMaxGuests" type="number" defaultValue={room?.roomMaxGuests ?? 2} slotProps={{ htmlInput: { min: 2 } }} />
            <TextField required label="Price (KRW)" name="roomPrice" type="number" defaultValue={room?.roomPrice} slotProps={{ htmlInput: { min: 1 } }} />
          </div>
          <TextField label="Description" name="roomDesc" multiline minRows={3} defaultValue={room?.roomDesc} />
          {!room && <label className="editor-upload">Room photos <input type="file" name="roomImages" multiple accept="image/jpeg,image/png" /></label>}
          {error && <Alert severity="error">{error}</Alert>}
        </form>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={saving}>Cancel</Button>
        <Button type="submit" form="room-editor" variant="contained" disabled={saving}>Save room</Button>
      </DialogActions>
    </Dialog>
  );
}

interface AdminProps {
  member: Member | null;
  rooms: Room[];
  members: Member[];
  onAdminSignIn: () => void;
  onRoomSave: (room: Room) => void;
  onRoomDelete: (id: string) => void;
  onMemberStatus: (id: string, status: MemberStatus) => void;
}

export function AdminPage({ member, rooms, members, onAdminSignIn, onRoomSave, onRoomDelete, onMemberStatus }: AdminProps) {
  const [tab, setTab] = useState(0);
  const [editing, setEditing] = useState<Room | null | undefined>(undefined);
  const [deleting, setDeleting] = useState<Room | null>(null);

  return (
    <div className="container page-section">
      <div className="eyebrow"><Shield size={17} /> ADMIN PREVIEW</div>
      <h1>Resort management.</h1>
      <p className="page-intro">Manage rooms and member statuses using demo data.</p>
      {member?.memberType === 'ADMIN' ? <>
        <Tabs value={tab} onChange={(_, value: number) => setTab(value)} aria-label="Admin sections">
          <Tab id="admin-tab-0" aria-controls="admin-panel-0" label="Rooms" />
          <Tab id="admin-tab-1" aria-controls="admin-panel-1" label="Members" />
        </Tabs>
        <div className="admin-panel" role="tabpanel" id={`admin-panel-${tab}`} aria-labelledby={`admin-tab-${tab}`}>
          {tab === 0 ? <>
            <div className="admin-actions"><Button variant="contained" startIcon={<Plus size={17} />} onClick={() => setEditing(null)}>Add room</Button></div>
            {!rooms.length && <EmptyState icon={<BedDouble size={29} />} title="No rooms yet" text="Add a room to put it in the catalog." />}
            {rooms.map((room) => (
              <article className="admin-row" key={room._id}>
                <div><strong>{room.roomNumber} · {room.roomName}</strong><small>{won.format(room.roomPrice)} · {room.roomStatus === 'AVAILABLE' ? 'Available' : 'Sold'}</small></div>
                <div className="admin-row-actions">
                  <Button variant="outlined" onClick={() => setEditing(room)}>Edit</Button>
                  <Button color="error" onClick={() => setDeleting(room)} startIcon={<Trash2 size={16} />}>Delete</Button>
                </div>
              </article>
            ))}
          </> : members.map((entry) => (
            <article className="admin-row" key={entry._id}>
              <div><strong>{entry.memberNick}</strong>{entry.memberPhone && <small>{entry.memberPhone}</small>}</div>
              <TextField select size="small" label="Status" value={entry.memberStatus} onChange={(event) => onMemberStatus(entry._id, event.target.value as MemberStatus)}>
                {Object.entries(memberStatusLabels).map(([key, label]) => <MenuItem key={key} value={key}>{label}</MenuItem>)}
              </TextField>
            </article>
          ))}
        </div>
        {editing !== undefined && <RoomEditor room={editing} rooms={rooms} onClose={() => setEditing(undefined)} onSave={(room) => { onRoomSave(room); setEditing(undefined); }} />}
        <Dialog open={Boolean(deleting)} onClose={() => setDeleting(null)} aria-labelledby="delete-title">
          <DialogTitle id="delete-title">Delete {deleting?.roomName}?</DialogTitle>
          <DialogContent>This removes the demo room from the catalog.</DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleting(null)}>Cancel</Button>
            <Button variant="contained" color="error" onClick={() => { if (deleting) onRoomDelete(deleting._id); setDeleting(null); }}>Delete room</Button>
          </DialogActions>
        </Dialog>
      </> : <EmptyState icon={<Shield size={29} />} title="Admin demo account" text="Switch to the demo admin account to try the management screens." action={<Button variant="contained" onClick={onAdminSignIn}>Open admin demo</Button>} />}
    </div>
  );
}
