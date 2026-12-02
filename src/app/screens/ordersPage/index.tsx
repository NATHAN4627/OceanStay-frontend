import { useEffect, useState } from "react";
import { AccountNav } from "../../components/account/AccountNav";
import { SignInRequired } from "../../components/auth/SignInRequired";
import { EmptyState } from "../../components/common/EmptyState";
import { RequestMessage } from "../../components/common/RequestMessage";
import { AssignmentOutlinedIcon } from "../../components/icons";
import { BrowseRoomsButton } from "../../components/rooms";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { useGlobals } from "../../hooks/useGlobals";
import { errorMessage } from "../../services/api";
import OrderService from "../../services/OrderService";
import { OrderCard } from "./OrderCard";
import { selectOrders, selectOrdersMemberId } from "./selector";
import { setOrders } from "./slice";

const orderService = new OrderService();

export function OrdersPage() {
  const { authMember, checkingSession } = useGlobals();

  return (
    <div className="container page-section">
      <h1>My stays.</h1>
      <p className="page-intro">
        See the dates and room details of your OceanStay purchases.
      </p>
      {checkingSession ? (
        <RequestMessage />
      ) : authMember ? (
        <>
          <AccountNav />
          <OrderHistory key={authMember._id} memberId={authMember._id} />
        </>
      ) : (
        <SignInRequired />
      )}
    </div>
  );
}

function OrderHistory({ memberId }: { memberId: string }) {
  const dispatch = useAppDispatch();
  const orders = useAppSelector(selectOrders);
  const ordersMemberId = useAppSelector(selectOrdersMemberId);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!loading) return;
    const controller = new AbortController();
    const { signal } = controller;

    orderService
      .getOrders(signal)
      .then((orders) => {
        if (!signal.aborted) dispatch(setOrders({ memberId, orders }));
      })
      .catch((error) => {
        if (!signal.aborted) setError(errorMessage(error));
      })
      .finally(() => {
        if (!signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [dispatch, loading, memberId]);

  function retryOrders() {
    setError("");
    setLoading(true);
  }

  if (error) return <RequestMessage error={error} onRetry={retryOrders} />;
  if (loading || ordersMemberId !== memberId) return <RequestMessage />;

  if (!orders.length) {
    return (
      <EmptyState
        icon={<AssignmentOutlinedIcon style={{ fontSize: 30 }} />}
        title="No stays yet"
        text="Your purchases will show up here."
        action={<BrowseRoomsButton />}
      />
    );
  }

  return (
    <div className="orders-list">
      {orders.map((order) => (
        <OrderCard order={order} key={order._id} />
      ))}
    </div>
  );
}
