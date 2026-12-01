import { useEffect, useState } from 'react';
import { useStore } from 'react-redux';
import { failedRequest, loadingRequest, readyRequest } from '../../../lib/requestState';
import type { Order } from '../../../lib/types';
import { AssignmentOutlinedIcon } from '../../components/icons';
import { AccountNav } from '../../components/account/AccountNav';
import { SignInRequired } from '../../components/auth/SignInRequired';
import { EmptyState } from '../../components/common/EmptyState';
import { RequestMessage } from '../../components/common/RequestMessage';
import { BrowseRoomsButton } from '../../components/rooms';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { useGlobals } from '../../hooks/useGlobals';
import { errorMessage } from '../../services/api';
import OrderService from '../../services/OrderService';
import type { RootState } from '../../store';
import { OrderCard } from './OrderCard';
import { selectOrders, selectOrdersMemberId } from './selector';
import { setOrders } from './slice';

const orderService = new OrderService();

export function OrdersPage() {
  const { authMember, checkingSession } = useGlobals();
  const memberId = authMember?._id;
  const orders = useAppSelector(selectOrders);
  const ordersMemberId = useAppSelector(selectOrdersMemberId);
  const dispatch = useAppDispatch();
  const store = useStore<RootState>();
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!memberId) return;
    const controller = new AbortController();
    const { signal } = controller;
    const pending = loadingRequest<Order[]>([]);

    dispatch(setOrders({ memberId, orders: pending }));
    // Signing out clears the orders state while a request may still be in flight.
    const isCurrentRequest = () => !signal.aborted && selectOrders(store.getState()) === pending;

    orderService.getOrders(signal)
      .then((orders) => {
        if (isCurrentRequest()) {
          dispatch(setOrders({ memberId, orders: readyRequest(orders) }));
        }
      })
      .catch((error) => {
        if (isCurrentRequest()) {
          dispatch(setOrders({ memberId, orders: failedRequest([], errorMessage(error)) }));
        }
      });

    return () => controller.abort();
  }, [attempt, dispatch, memberId, store]);

  const loaded = ordersMemberId === memberId && orders.status === 'ready';
  const error = ordersMemberId === memberId ? orders.error : null;

  return (
    <div className="container page-section">
      <h1>My stays.</h1>
      <p className="page-intro">See the dates and room details of your OceanStay purchases.</p>
      {checkingSession ? <RequestMessage /> : authMember ? <>
        <AccountNav />
        {!loaded ? <RequestMessage error={error} onRetry={() => setAttempt((current) => current + 1)} />
          : orders.data.length ? <div className="orders-list">{orders.data.map((order) => <OrderCard order={order} key={order._id} />)}</div>
          : <EmptyState icon={<AssignmentOutlinedIcon style={{ fontSize: 30 }} />} title="No stays yet" text="Your purchases will show up here." action={<BrowseRoomsButton />} />}
      </> : <SignInRequired />}
    </div>
  );
}
