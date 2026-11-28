import { useState, type FormEvent } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import { ArrowLeft, ArrowRight, CalendarDays, Heart, Search, Waves } from 'lucide-react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { displayDate, roomImage, validDates, won } from '../../lib/demo';
import { roomTypes, type Room, type StayDates } from '../../lib/types';
import { BrowseRoomsButton, EmptyState, FavoriteButton, RoomFeatures, RoomGrid, type RoomListProps } from '../components/Rooms';

const sortOptions = { createdAt: 'Newest', roomPrice: 'Price: low to high', roomNumber: 'Room number' };

export function RoomsPage({ rooms, favorites, onFavorite }: RoomListProps) {
  const [query, setQuery] = useSearchParams();
  const requestedType = query.get('roomType') ?? '';
  const roomType = Object.hasOwn(roomTypes, requestedType) ? requestedType : '';
  const sort = query.get('order') ?? 'createdAt';
  const requestedGuests = Number(query.get('guests'));
  const guests = Number.isInteger(requestedGuests) && requestedGuests >= 1 && requestedGuests <= 8 ? requestedGuests : 0;
  const checkIn = query.get('checkInDate');
  const checkOut = query.get('checkOutDate');

  const visible = rooms.filter((room) => (!roomType || room.roomType === roomType) && room.roomMaxGuests >= guests);
  visible.sort((a, b) => {
    if (sort === 'roomPrice') return a.roomPrice - b.roomPrice;
    if (sort === 'roomNumber') return a.roomNumber.localeCompare(b.roomNumber, undefined, { numeric: true });
    return b.createdAt.localeCompare(a.createdAt);
  });

  function updateFilter(key: string, value: string) {
    const updated = new URLSearchParams(query);
    if (value) updated.set(key, value);
    else updated.delete(key);
    setQuery(updated, { replace: true });
  }

  return (
    <div className="container page-section">
      <div className="eyebrow"><Waves size={19} strokeWidth={1.65} /> ROOMS & SUITES</div>
      <h1>Stay by the sea.</h1>
      <p className="page-intro">Choose a room with the right amount of space for your stay.</p>
      <div className="catalog-filters">
        <TextField select label="Room type" value={roomType} onChange={(event) => updateFilter('roomType', event.target.value)} slotProps={{ inputLabel: { shrink: true }, select: { displayEmpty: true } }}>
          <MenuItem value="">All room types</MenuItem>
          {Object.entries(roomTypes).map(([key, name]) => <MenuItem value={key} key={key}>{name}</MenuItem>)}
        </TextField>
        <TextField select label="Guests" value={guests ? String(guests) : ''} onChange={(event) => updateFilter('guests', event.target.value)} slotProps={{ inputLabel: { shrink: true }, select: { displayEmpty: true } }}>
          <MenuItem value="">Any group size</MenuItem>
          {Array.from({ length: 8 }, (_, index) => index + 1).map((amount) => <MenuItem value={String(amount)} key={amount}>{amount}</MenuItem>)}
        </TextField>
        <TextField select label="Sort by" value={Object.hasOwn(sortOptions, sort) ? sort : 'createdAt'} onChange={(event) => updateFilter('order', event.target.value)}>
          {Object.entries(sortOptions).map(([key, label]) => <MenuItem value={key} key={key}>{label}</MenuItem>)}
        </TextField>
      </div>
      <div className="catalog-summary">
        <span aria-live="polite">{visible.length} {visible.length === 1 ? 'room' : 'rooms'}</span>
        {checkIn && checkOut && <span><CalendarDays size={16} /> {displayDate(checkIn)} – {displayDate(checkOut)}</span>}
      </div>
      {visible.length
        ? <RoomGrid rooms={visible} favorites={favorites} onFavorite={onFavorite} search={query.toString()} />
        : <EmptyState icon={<Search size={28} />} title="No matching rooms" text="Try a different room type or group size." action={<Button variant="outlined" onClick={() => setQuery({})}>Clear filters</Button>} />}
    </div>
  );
}

export function FavoritesPage({ rooms, favorites, onFavorite }: RoomListProps) {
  const savedRooms = favorites
    .map((id) => rooms.find((room) => room._id === id))
    .filter((room): room is Room => room !== undefined);
  return (
    <div className="container page-section">
      <div className="eyebrow"><Heart size={17} strokeWidth={1.65} /> YOUR SHORTLIST</div>
      <h1>Saved rooms.</h1>
      <p className="page-intro">Keep the rooms you like together while you decide.</p>
      {savedRooms.length
        ? <RoomGrid rooms={savedRooms} favorites={favorites} onFavorite={onFavorite} />
        : <EmptyState icon={<Heart size={31} strokeWidth={1.45} />} title="Nothing saved yet" text="Tap the heart on any room to add it here." action={<BrowseRoomsButton />} />}
    </div>
  );
}

function PurchasePanel({ room, onPurchase }: { room: Room; onPurchase: (room: Room, dates: StayDates) => boolean }) {
  const [query] = useSearchParams();
  const [dates, setDates] = useState<StayDates>({
    checkInDate: query.get('checkInDate') ?? '',
    checkOutDate: query.get('checkOutDate') ?? '',
  });
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function preparePurchase(event: FormEvent) {
    event.preventDefault();
    if (!validDates(dates)) {
      setError('Check-out must be after check-in.');
      return;
    }
    setConfirm(true);
  }

  function completePurchase() {
    setConfirm(false);
    if (onPurchase(room, dates)) navigate('/orders');
  }

  return (
    <aside className="purchase-panel">
      <p className="purchase-label">Room price</p>
      <strong className="purchase-price">{won.format(room.roomPrice)}</strong>
      {room.roomStatus === 'SOLD'
        ? <Alert severity="info" className="purchase-info">This room has been sold.</Alert>
        : <form className="form-stack" onSubmit={preparePurchase}>
            <TextField required type="date" label="Check in" value={dates.checkInDate} onChange={(event) => { setDates({ ...dates, checkInDate: event.target.value }); setError(''); }} slotProps={{ inputLabel: { shrink: true } }} />
            <TextField required type="date" label="Check out" value={dates.checkOutDate} onChange={(event) => { setDates({ ...dates, checkOutDate: event.target.value }); setError(''); }} slotProps={{ inputLabel: { shrink: true } }} />
            {error && <Alert severity="error">{error}</Alert>}
            <Button type="submit" variant="contained" endIcon={<ArrowRight size={18} />}>Continue to demo purchase</Button>
            <small className="muted">Preview only. No payment is collected.</small>
          </form>}
      <Dialog open={confirm} onClose={() => setConfirm(false)} aria-labelledby="purchase-confirm">
        <DialogTitle id="purchase-confirm">Confirm demo purchase</DialogTitle>
        <DialogContent>{room.roomName} · {displayDate(dates.checkInDate)} – {displayDate(dates.checkOutDate)} · {won.format(room.roomPrice)}</DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirm(false)}>Back</Button>
          <Button onClick={completePurchase} variant="contained">Confirm demo purchase</Button>
        </DialogActions>
      </Dialog>
    </aside>
  );
}

export function RoomDetailPage({ rooms, favorites, onFavorite, onPurchase }: RoomListProps & { onPurchase: (room: Room, dates: StayDates) => boolean }) {
  const { id } = useParams();
  const [query] = useSearchParams();
  const room = rooms.find((entry) => entry._id === id);
  const [selected, setSelected] = useState(0);

  if (!room) return <div className="container page-section"><EmptyState icon={<Search size={28} />} title="Room not found" text="This room may have been removed." action={<BrowseRoomsButton />} /></div>;

  return (
    <div className="container page-section detail-page">
      <Link className="back-link" to={{ pathname: '/rooms', search: query.toString() }}><ArrowLeft size={17} /> All rooms</Link>
      <div className="detail-heading">
        <div>
          <div className="eyebrow"><Waves size={19} strokeWidth={1.65} /> ROOM {room.roomNumber}</div>
          <h1>{room.roomName}</h1>
          <RoomFeatures room={room} />
        </div>
        <FavoriteButton room={room} saved={favorites.includes(room._id)} onFavorite={onFavorite} />
      </div>
      <div className="detail-layout">
        <div>
          <img className="detail-image" src={room.roomImages[selected] || roomImage(room)} alt={room.roomName} />
          {room.roomImages.length > 1 && <div className="image-thumbs">
            {room.roomImages.map((src, index) => <button type="button" key={index} onClick={() => setSelected(index)} aria-label={`Show photo ${index + 1}`} aria-pressed={index === selected}><img src={src} alt="" /></button>)}
          </div>}
          <h2>About this room</h2>
          <p>{room.roomDesc || 'A comfortable room for your stay at OceanStay.'}</p>
        </div>
        <PurchasePanel key={room._id} room={room} onPurchase={onPurchase} />
      </div>
    </div>
  );
}
