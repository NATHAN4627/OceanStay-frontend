import { useEffect, useState } from "react";
import { ArrowBackIcon, SearchIcon, WavesIcon } from "../../components/icons";
import { Link, useLocation, useParams } from "react-router-dom";
import { EmptyState } from "../../components/common/EmptyState";
import { RequestMessage } from "../../components/common/RequestMessage";
import {
  BrowseRoomsButton,
  FavoriteButton,
  RoomFeatures,
  RoomImage,
} from "../../components/rooms";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { useFavorites } from "../../hooks/useFavorites";
import { errorMessage } from "../../services/api";
import RoomService from "../../services/RoomService";
import { PurchasePanel } from "./PurchasePanel";
import { selectRoom, selectRoomsRevision } from "./selector";
import { invalidateRooms, setRoom } from "./slice";

const roomService = new RoomService();

export function RoomDetail() {
  const { id } = useParams<{ id: string }>();
  const { search } = useLocation();
  const detail = useAppSelector(selectRoom);
  const revision = useAppSelector(selectRoomsRevision);
  const dispatch = useAppDispatch();
  const { favorites, onFavorite } = useFavorites();
  const [selected, setSelected] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    roomService
      .getRoom(id)
      .then((room) => {
        if (active) dispatch(setRoom(room));
      })
      .catch((error) => {
        if (active) setError(errorMessage(error));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [dispatch, id, revision]);

  const room = detail?._id === id ? detail : null;
  const images = room?.roomImages ?? [];

  return (
    <div className="container page-section detail-page">
      <Link className="back-link" to={{ pathname: "/rooms", search }}>
        <ArrowBackIcon style={{ fontSize: 17 }} /> All rooms
      </Link>
      {error && (
        <RequestMessage
          error={error}
          onRetry={() => dispatch(invalidateRooms())}
        />
      )}
      {!room &&
        !error &&
        (loading ? (
          <RequestMessage />
        ) : (
          <EmptyState
            icon={<SearchIcon style={{ fontSize: 28 }} />}
            title="Room not found"
            text="This room may have been removed."
            action={<BrowseRoomsButton />}
          />
        ))}
      {room && !error && (
        <>
          <div className="detail-heading">
            <div>
              <div className="eyebrow">
                <WavesIcon style={{ fontSize: 19 }} /> ROOM {room.roomNumber}
              </div>
              <h1>{room.roomName}</h1>
              <RoomFeatures room={room} />
            </div>
            <FavoriteButton
              room={room}
              saved={favorites.includes(room._id)}
              onFavorite={onFavorite}
            />
          </div>
          <div className="detail-layout">
            <div>
              <RoomImage
                className="detail-image"
                src={images[selected] || images[0]}
                alt={room.roomName}
              />
              {images.length > 1 && (
                <div className="image-thumbs">
                  {images.map((src, index) => (
                    <button
                      type="button"
                      key={`${src}-${index}`}
                      onClick={() => setSelected(index)}
                      aria-label={`Show photo ${index + 1}`}
                      aria-pressed={index === selected}
                    >
                      <RoomImage src={src} alt="" />
                    </button>
                  ))}
                </div>
              )}
              <h2>About this room</h2>
              <p>
                {room.roomDesc ||
                  "A comfortable room for your stay at OceanStay."}
              </p>
            </div>
            <PurchasePanel key={room._id} room={room} />
          </div>
        </>
      )}
    </div>
  );
}
