import { useEffect, useState } from 'react';
import { failedRequest, loadingRequest, readyRequest } from '../../../lib/requestState';
import { FavoriteBorderRoundedIcon } from '../../components/icons';
import { EmptyState } from '../../components/common/EmptyState';
import { RequestMessage } from '../../components/common/RequestMessage';
import { BrowseRoomsButton, RoomGrid } from '../../components/rooms';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { useFavorites } from '../../hooks/useFavorites';
import { errorMessage } from '../../services/api';
import RoomService from '../../services/RoomService';
import { selectRoomsRevision } from '../roomsPage/selector';
import { selectFavoriteRooms, selectFavoritesMemberId } from './selector';
import { setFavoriteRooms } from './slice';

const roomService = new RoomService();

export function FavoritesPage() {
  const { favorites, onFavorite, memberId, ready } = useFavorites();
  const rooms = useAppSelector(selectFavoriteRooms);
  const roomsOwner = useAppSelector(selectFavoritesMemberId);
  const revision = useAppSelector(selectRoomsRevision);
  const dispatch = useAppDispatch();
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!ready) return;
    const controller = new AbortController();
    const { signal } = controller;

    dispatch(setFavoriteRooms({ memberId, rooms: loadingRequest([]) }));
    roomService.getFavoriteRooms(favorites, signal)
      .then((rooms) => {
        if (!signal.aborted) {
          dispatch(setFavoriteRooms({ memberId, rooms: readyRequest(rooms) }));
        }
      })
      .catch((error) => {
        if (!signal.aborted) {
          dispatch(setFavoriteRooms({ memberId, rooms: failedRequest([], errorMessage(error)) }));
        }
      });

    return () => controller.abort();
  }, [attempt, dispatch, favorites, memberId, ready, revision]);

  const visible = roomsOwner === memberId ? rooms.data.filter((room) => favorites.includes(room._id)) : [];
  const loading = !ready || roomsOwner !== memberId || rooms.status === 'idle' || (rooms.status === 'loading' && favorites.length > 0);

  return (
    <div className="container page-section">
      <div className="eyebrow"><FavoriteBorderRoundedIcon style={{ fontSize: 17 }} /> YOUR SHORTLIST</div>
      <h1>Saved rooms.</h1>
      <p className="page-intro">Keep the rooms you like together while you decide.</p>
      {roomsOwner === memberId && rooms.error
        ? <RequestMessage error={rooms.error} onRetry={() => setAttempt((current) => current + 1)} />
        : loading ? <RequestMessage />
        : visible.length
          ? <RoomGrid rooms={visible} favorites={favorites} onFavorite={onFavorite} />
          : <EmptyState icon={<FavoriteBorderRoundedIcon style={{ fontSize: 31 }} />} title="Nothing saved yet" text="Tap the heart on any room to add it here." action={<BrowseRoomsButton />} />}
    </div>
  );
}
