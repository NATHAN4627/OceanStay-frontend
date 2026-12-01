import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import {
  BedOutlinedIcon,
  FavoriteBorderRoundedIcon,
  FavoriteRoundedIcon,
  GroupsOutlinedIcon,
  NorthEastIcon,
} from "../icons";
import { Link } from "react-router-dom";
import { won } from "../../../lib/booking";
import { assetUrl, roomPlaceholder } from "../../../lib/images";
import { roomTypes, type Room } from "../../../lib/types";

interface RoomGridProps {
  rooms: Room[];
  favorites: string[];
  onFavorite: (id: string) => void;
  search?: string;
}

export function FavoriteButton({
  room,
  saved,
  onFavorite,
}: {
  room: Room;
  saved: boolean;
  onFavorite: (id: string) => void;
}) {
  const FavoriteIcon = saved ? FavoriteRoundedIcon : FavoriteBorderRoundedIcon;

  return (
    <IconButton
      className={`favorite-button${saved ? " is-saved" : ""}`}
      aria-label={`Save ${room.roomName}`}
      aria-pressed={saved}
      onClick={() => onFavorite(room._id)}
    >
      <FavoriteIcon style={{ fontSize: 20 }} />
    </IconButton>
  );
}

export function RoomFeatures({ room }: { room: Room }) {
  return (
    <div className="room-features">
      <span>
        <GroupsOutlinedIcon style={{ fontSize: 16 }} /> {room.roomMaxGuests}{" "}
        guests
      </span>
      <span>
        <BedOutlinedIcon style={{ fontSize: 17 }} /> {roomTypes[room.roomType]}
      </span>
    </div>
  );
}

export function RoomGrid({
  rooms,
  favorites,
  onFavorite,
  search,
}: RoomGridProps) {
  return (
    <div className="room-grid">
      {rooms.map((room) => {
        const route = {
          pathname: `/rooms/${room._id}`,
          search: search ? `?${search}` : "",
        };
        return (
          <article className="room-card" key={room._id}>
            <div className="room-photo">
              <Link to={route} tabIndex={-1} aria-hidden="true">
                <RoomImage src={room.roomImages?.[0]} alt="" loading="lazy" />
              </Link>
              {room.roomStatus === "SOLD" && (
                <span className="room-status">Sold</span>
              )}
              <FavoriteButton
                room={room}
                saved={favorites.includes(room._id)}
                onFavorite={onFavorite}
              />
            </div>
            <div className="room-card-body">
              <h3>
                <Link to={route}>{room.roomName}</Link>
              </h3>
              <RoomFeatures room={room} />
              <div className="room-card-foot">
                <strong>{won.format(room.roomPrice)}</strong>
                <IconButton
                  component={Link}
                  to={route}
                  className="room-link"
                  aria-label={`View ${room.roomName}`}
                >
                  <NorthEastIcon style={{ fontSize: 20 }} />
                </IconButton>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function BrowseRoomsButton({
  label = "Browse rooms",
}: {
  label?: string;
}) {
  return (
    <Button
      component={Link}
      to="/rooms"
      variant="contained"
      endIcon={<NorthEastIcon style={{ fontSize: 18 }} />}
    >
      {label}
    </Button>
  );
}

export function RoomImage({
  src,
  alt,
  className,
  loading,
}: {
  src?: string;
  alt: string;
  className?: string;
  loading?: "lazy";
}) {
  return (
    <img
      src={assetUrl(src) ?? roomPlaceholder}
      alt={alt}
      className={className}
      loading={loading}
      onError={({ currentTarget }) => {
        if (currentTarget.getAttribute("src") !== roomPlaceholder)
          currentTarget.src = roomPlaceholder;
      }}
    />
  );
}
