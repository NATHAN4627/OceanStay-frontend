import Button from "@mui/material/Button";
import { NorthEastIcon, WavesIcon } from "../../components/icons";
import { Link } from "react-router-dom";
import { RequestMessage } from "../../components/common/RequestMessage";
import { Rooms as RoomCards } from "../../components/rooms";
import { useAppSelector } from "../../hooks";
import { useFavorites } from "../../hooks/useFavorites";
import { selectRooms } from "./selector";

interface RoomsProps {
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

export function Rooms({ loading, error, onRetry }: RoomsProps) {
  const rooms = useAppSelector(selectRooms);
  const { favorites, onFavorite } = useFavorites();

  return (
    <section className="container home-rooms" aria-labelledby="rooms-title">
      <div className="section-heading">
        <div>
          <div className="eyebrow">
            <WavesIcon style={{ fontSize: 19 }} /> ROOMS & SUITES
          </div>
          <h2 id="rooms-title">Find your coastal retreat.</h2>
          <p>From a quiet room for two to a suite with space for everyone.</p>
        </div>
        <Button
          component={Link}
          to="/rooms"
          variant="outlined"
          endIcon={<NorthEastIcon style={{ fontSize: 18 }} />}
          className="outline-link"
        >
          View all rooms
        </Button>
      </div>
      {loading ? (
        <RequestMessage />
      ) : error ? (
        <RequestMessage error={error} onRetry={onRetry} />
      ) : rooms.length ? (
        <RoomCards
          rooms={rooms}
          favorites={favorites}
          onFavorite={onFavorite}
        />
      ) : (
        <p className="muted">There are no rooms to display right now.</p>
      )}
    </section>
  );
}
