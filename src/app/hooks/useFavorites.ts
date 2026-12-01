import { useEffect } from "react";
import { useStore } from "react-redux";
import { getFavorites, saveFavorites } from "../../lib/favorites";
import { useAppDispatch, useAppSelector } from "../hooks";
import { selectFavoriteIds } from "../screens/favoritesPage/selector";
import { setFavoriteIds } from "../screens/favoritesPage/slice";
import type { RootState } from "../store";
import { useGlobals } from "./useGlobals";

const emptyFavorites: string[] = [];

export function useFavorites() {
  const { authMember, checkingSession } = useGlobals();
  const memberId = authMember?._id ?? "guest";
  const store = useStore<RootState>();
  const dispatch = useAppDispatch();
  const saved = useAppSelector((state) => selectFavoriteIds(state, memberId));

  useEffect(() => {
    if (saved === undefined && !checkingSession) {
      dispatch(setFavoriteIds({ memberId, ids: getFavorites(memberId) }));
    }
  }, [checkingSession, dispatch, memberId, saved]);

  function onFavorite(id: string) {
    const current =
      selectFavoriteIds(store.getState(), memberId) ?? getFavorites(memberId);
    const ids = current.includes(id)
      ? current.filter((entry) => entry !== id)
      : [...current, id];
    dispatch(setFavoriteIds({ memberId, ids }));
    saveFavorites(memberId, ids);
  }

  return {
    favorites: saved ?? emptyFavorites,
    onFavorite,
    memberId,
    ready: !checkingSession && saved !== undefined,
  };
}
