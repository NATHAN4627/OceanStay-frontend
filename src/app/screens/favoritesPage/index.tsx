import { useEffect, useState } from "react";
import type { Room } from "../../../lib/types";
import { FavoriteBorderRoundedIcon } from "../../components/icons";
import { SignInRequired } from "../../components/auth/SignInRequired";
import { EmptyState } from "../../components/common/EmptyState";
import { RequestMessage } from "../../components/common/RequestMessage";
import { BrowseRoomsButton, Rooms } from "../../components/rooms";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { useFavorites } from "../../hooks/useFavorites";
import { useGlobals } from "../../hooks/useGlobals";
import { errorMessage } from "../../services/api";
import RoomService from "../../services/RoomService";
import { selectRoomsRevision } from "../roomsPage/selector";
import { invalidateRooms } from "../roomsPage/slice";
import { selectFavoriteRooms } from "./selector";
import { setFavoriteRooms } from "./slice";

const roomService = new RoomService();

export function FavoritesPage() {
  const { authMember, checkingSession } = useGlobals();
  const { favorites, onFavorite, ready } = useFavorites();
  const rooms = useAppSelector(selectFavoriteRooms);
  const revision = useAppSelector(selectRoomsRevision);
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!ready || !favorites.length) return;
    const controller = new AbortController();
    const { signal } = controller;
    setLoading(true);
    setError("");

    Promise.all(favorites.map((id) => roomService.getRoom(id, signal)))
      .then((rooms) => {
        if (!signal.aborted) {
          const availableRooms = rooms.filter(
            (room): room is Room => room !== null,
          );
          dispatch(setFavoriteRooms(availableRooms));
        }
      })
      .catch((error) => {
        if (!signal.aborted) setError(errorMessage(error));
      })
      .finally(() => {
        if (!signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [dispatch, favorites, ready, revision]);

  const visible = rooms.filter((room) => favorites.includes(room._id));

  return (
    <div className="container page-section">
      <div className="eyebrow">
        <FavoriteBorderRoundedIcon style={{ fontSize: 17 }} /> YOUR SHORTLIST
      </div>
      <h1>Saved rooms.</h1>
      <p className="page-intro">
        Keep the rooms you like together while you decide.
      </p>
      {checkingSession ? (
        <RequestMessage />
      ) : !authMember ? (
        <SignInRequired />
      ) : !ready || (favorites.length > 0 && loading) ? (
        <RequestMessage />
      ) : favorites.length > 0 && error ? (
        <RequestMessage
          error={error}
          onRetry={() => dispatch(invalidateRooms())}
        />
      ) : visible.length ? (
        <Rooms rooms={visible} favorites={favorites} onFavorite={onFavorite} />
      ) : (
        <EmptyState
          icon={<FavoriteBorderRoundedIcon style={{ fontSize: 31 }} />}
          title="Nothing saved yet"
          text="Tap the heart on any room to add it here."
          action={<BrowseRoomsButton />}
        />
      )}
    </div>
  );
}
