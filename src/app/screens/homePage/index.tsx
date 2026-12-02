import { useEffect, useState } from "react";
import type { Room } from "../../../lib/types";
import { useAppDispatch } from "../../hooks";
import { errorMessage } from "../../services/api";
import RoomService from "../../services/RoomService";
import type { AppDispatch } from "../../store";
import { CoastalStory } from "./CoastalStory";
import { Rooms } from "./Rooms";
import { Statistics } from "./Statistics";
import { MainBanner } from "./MainBanner";
import { setRooms } from "./slice";
import "../../css/home.css";

const actionDispatch = (dispatch: AppDispatch) => ({
  setRooms: (data: Room[]) => dispatch(setRooms(data)),
});

export function HomePage() {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading) return;

    const { setRooms } = actionDispatch(dispatch);
    const room = new RoomService();
    let active = true;

    room
      .getRooms({ order: "createdAt", page: 1, limit: 3 })
      .then((data) => {
        if (active) setRooms(data);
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
  }, [dispatch, loading]);

  function retryRooms() {
    setError(null);
    setLoading(true);
  }

  return (
    <>
      <MainBanner />
      <Statistics />
      <Rooms loading={loading} error={error} onRetry={retryRooms} />
      <CoastalStory />
    </>
  );
}
