import { useRef, useState } from "react";
import { useHistory } from "react-router-dom";
import type { StayDates } from "../../lib/types";
import { useAppDispatch } from "../hooks";
import { invalidateRooms } from "../screens/roomsPage/slice";
import { errorMessage } from "../services/api";
import OrderService from "../services/OrderService";
import { useGlobals } from "./useGlobals";

const orderService = new OrderService();

export function usePurchase() {
  const history = useHistory();
  const dispatch = useAppDispatch();
  const { authMember, checkingSession, openAuth } = useGlobals();
  const active = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function purchase(roomId: string, dates: StayDates) {
    if (active.current || checkingSession) return;
    if (!authMember) {
      openAuth();
      return;
    }
    setError("");
    active.current = true;
    setBusy(true);
    try {
      await orderService.buyRoom(roomId, dates);
      dispatch(invalidateRooms());
      history.push("/orders");
    } catch (error) {
      setError(errorMessage(error));
      dispatch(invalidateRooms());
    } finally {
      active.current = false;
      setBusy(false);
    }
  }

  return { authMember, checkingSession, openAuth, purchase, busy, error };
}
