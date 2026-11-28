import type { ReactNode } from 'react';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { ArrowUpRight, BedDouble, Heart, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { roomImage, won } from '../../lib/demo';
import { roomTypes, type Room } from '../../lib/types';

export interface RoomListProps {
  rooms: Room[];
  favorites: string[];
  onFavorite: (id: string) => void;
  search?: string;
}

export function EmptyState({ icon, title, text, action }: { icon: ReactNode; title: string; text: string; action?: ReactNode }) {
  return <div className="empty-state">{icon}<h2>{title}</h2><p>{text}</p>{action}</div>;
}

export function FavoriteButton({ room, saved, onFavorite }: { room: Room; saved: boolean; onFavorite: (id: string) => void }) {
  return (
    <IconButton
      className={`favorite-button${saved ? ' is-saved' : ''}`}
      aria-label={`Save ${room.roomName}`}
      aria-pressed={saved}
      onClick={() => onFavorite(room._id)}
    >
      <Heart size={20} strokeWidth={1.7} fill={saved ? 'currentColor' : 'none'} />
    </IconButton>
  );
}

export function RoomFeatures({ room }: { room: Room }) {
  return (
    <div className="room-features">
      <span><UsersRound size={16} strokeWidth={1.6} /> {room.roomMaxGuests} guests</span>
      <span><BedDouble size={17} strokeWidth={1.6} /> {roomTypes[room.roomType]}</span>
    </div>
  );
}

export function RoomGrid({ rooms, favorites, onFavorite, search }: RoomListProps) {
  return (
    <div className="room-grid">
      {rooms.map((room) => {
        const route = { pathname: `/rooms/${room._id}`, search };
        return (
          <article className="room-card" key={room._id}>
            <div className="room-photo">
              <Link to={route} tabIndex={-1} aria-hidden="true"><img src={roomImage(room)} alt="" loading="lazy" /></Link>
              {room.roomStatus === 'SOLD' && <span className="room-status">Sold</span>}
              <FavoriteButton room={room} saved={favorites.includes(room._id)} onFavorite={onFavorite} />
            </div>
            <div className="room-card-body">
              <h3><Link to={route}>{room.roomName}</Link></h3>
              <RoomFeatures room={room} />
              <div className="room-card-foot">
                <strong>{won.format(room.roomPrice)}</strong>
                <IconButton component={Link} to={route} className="room-link" aria-label={`View ${room.roomName}`}><ArrowUpRight size={20} strokeWidth={1.7} /></IconButton>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function BrowseRoomsButton({ label = 'Browse rooms' }: { label?: string }) {
  return <Button component={Link} to="/rooms" variant="contained" endIcon={<ArrowUpRight size={18} />}>{label}</Button>;
}
