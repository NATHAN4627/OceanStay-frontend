import { lazy, Suspense, useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Footer, Header } from './components/Layout';
import { BrowseRoomsButton, EmptyState } from './components/Rooms';
import { AboutPage, HomePage } from './screens/HomePage';
import { demoAdmin, demoGuest, demoMembers, demoRooms, getFavorites, saveFavorites } from '../lib/demo';
import type { Member, MemberStatus, Order, Room, StayDates } from '../lib/types';

const AuthDialog = lazy(() => import('./components/AuthDialog').then(({ AuthDialog }) => ({ default: AuthDialog })));
const OrdersPage = lazy(() => import('./screens/AccountPage').then(({ OrdersPage }) => ({ default: OrdersPage })));
const ProfilePage = lazy(() => import('./screens/AccountPage').then(({ ProfilePage }) => ({ default: ProfilePage })));
const AdminPage = lazy(() => import('./screens/AdminPage').then(({ AdminPage }) => ({ default: AdminPage })));
const RoomsPage = lazy(() => import('./screens/RoomsPage').then(({ RoomsPage }) => ({ default: RoomsPage })));
const RoomDetailPage = lazy(() => import('./screens/RoomsPage').then(({ RoomDetailPage }) => ({ default: RoomDetailPage })));
const FavoritesPage = lazy(() => import('./screens/RoomsPage').then(({ FavoritesPage }) => ({ default: FavoritesPage })));

interface Purchase {
  roomId: string;
  dates: StayDates;
}

export function App() {
  const [rooms, setRooms] = useState(demoRooms);
  const [members, setMembers] = useState(demoMembers);
  const [member, setMember] = useState<Member | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [authOpen, setAuthOpen] = useState(false);
  const [pending, setPending] = useState<Purchase | null>(null);
  const [favoritesByMember, setFavoritesByMember] = useState<Record<string, string[]>>(() => ({ [demoGuest._id]: getFavorites(demoGuest._id) }));
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const favoriteId = member?._id ?? demoGuest._id;
  const favorites = favoritesByMember[favoriteId] ?? [];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  function toggleFavorite(id: string) {
    const updated = favorites.includes(id) ? favorites.filter((entry) => entry !== id) : [...favorites, id];
    setFavoritesByMember((current) => ({ ...current, [favoriteId]: updated }));
    saveFavorites(favoriteId, updated);
  }

  function completePurchase(buyer: Member, purchase: Purchase) {
    const room = rooms.find((entry) => entry._id === purchase.roomId);
    if (!room || room.roomStatus !== 'AVAILABLE') return false;
    const order: Order = {
      _id: crypto.randomUUID(),
      memberId: buyer._id,
      roomId: room._id,
      amount: room.roomPrice,
      orderRoomInfo: { roomName: room.roomName, roomNumber: room.roomNumber, roomType: room.roomType },
      ...purchase.dates,
      createdAt: new Date().toISOString(),
    };
    setRooms((current) => current.map((entry) => entry._id === room._id ? { ...entry, roomStatus: 'SOLD' } : entry));
    setOrders((current) => [order, ...current]);
    return true;
  }

  function purchaseRoom(room: Room, dates: StayDates) {
    const purchase = { roomId: room._id, dates };
    if (member) return completePurchase(member, purchase);
    setPending(purchase);
    setAuthOpen(true);
    return false;
  }

  function signIn(nickname?: string) {
    const preview = members.find((entry) => entry._id === demoGuest._id) ?? demoGuest;
    if (!nickname && preview.memberStatus !== 'ACTIVE') return 'This demo account is inactive.';
    const buyer = nickname ? { ...demoGuest, _id: crypto.randomUUID(), memberNick: nickname } : preview;
    if (nickname) setMembers((current) => [...current, buyer]);
    setMember(buyer);
    setAuthOpen(false);
    if (pending && completePurchase(buyer, pending)) navigate('/orders');
    setPending(null);
  }

  function signInAdmin() {
    setMember(demoAdmin);
    setFavoritesByMember((current) => ({ ...current, [demoAdmin._id]: current[demoAdmin._id] ?? getFavorites(demoAdmin._id) }));
  }

  function updateProfile(next: Member) {
    setMember(next);
    setMembers((current) => current.map((entry) => entry._id === next._id ? next : entry));
  }

  function saveRoom(next: Room) {
    setRooms((current) => current.some((entry) => entry._id === next._id)
      ? current.map((entry) => entry._id === next._id ? next : entry)
      : [next, ...current]);
  }

  function setMemberStatus(id: string, status: MemberStatus) {
    setMembers((current) => current.map((entry) => entry._id === id ? { ...entry, memberStatus: status } : entry));
  }

  const roomProps = { rooms, favorites, onFavorite: toggleFavorite };
  const openSignIn = () => setAuthOpen(true);

  return (
    <>
      <Header member={member} onSignIn={openSignIn} />
      <main>
        <Suspense fallback={<div className="container page-section" role="status">Loading…</div>}>
          <Routes>
            <Route path="/" element={<HomePage {...roomProps} />} />
            <Route path="/rooms" element={<RoomsPage {...roomProps} />} />
            <Route path="/rooms/:id" element={<RoomDetailPage key={pathname} {...roomProps} onPurchase={purchaseRoom} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/favorites" element={<FavoritesPage {...roomProps} />} />
            <Route path="/profile" element={<ProfilePage member={member} onSignIn={openSignIn} onSignOut={() => { setMember(null); navigate('/'); }} onSave={updateProfile} />} />
            <Route path="/orders" element={<OrdersPage member={member} orders={orders.filter((order) => order.memberId === member?._id)} onSignIn={openSignIn} />} />
            <Route path="/admin" element={<AdminPage member={member} rooms={rooms} members={members} onAdminSignIn={signInAdmin} onRoomSave={saveRoom} onRoomDelete={(id) => setRooms((current) => current.filter((room) => room._id !== id))} onMemberStatus={setMemberStatus} />} />
            <Route path="*" element={<div className="container page-section"><EmptyState icon={<Search size={28} />} title="Page not found" text="This page may have moved." action={<BrowseRoomsButton />} /></div>} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <Suspense fallback={null}>
        {authOpen && <AuthDialog open={authOpen} notice={pending ? 'Use a demo account to complete this purchase.' : undefined} onClose={() => { setAuthOpen(false); setPending(null); }} onSignIn={signIn} />}
      </Suspense>
    </>
  );
}
