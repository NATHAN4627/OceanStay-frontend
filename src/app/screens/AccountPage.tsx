import { useState, type FormEvent, type ChangeEvent } from 'react';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { CalendarDays, ClipboardList, Heart, LogOut, Settings, Upload, UserRound } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { demoGuest, displayDate, imageAllowed, readImage, won } from '../../lib/demo';
import { roomTypes, type Member, type Order } from '../../lib/types';
import { BrowseRoomsButton, EmptyState } from '../components/Rooms';

function AccountNav() {
  return (
    <nav className="account-nav" aria-label="Account navigation">
      <NavLink to="/profile"><Settings size={17} /> Profile</NavLink>
      <NavLink to="/orders"><ClipboardList size={17} /> My stays</NavLink>
      <NavLink to="/favorites"><Heart size={17} /> Saved rooms</NavLink>
    </nav>
  );
}

function SignInRequired({ onSignIn }: { onSignIn: () => void }) {
  return <EmptyState icon={<UserRound size={29} />} title="Sign in to continue" text="Use a demo account to preview this page." action={<Button variant="contained" onClick={onSignIn}>Sign in</Button>} />;
}

function ProfileForm({ member, onSave }: { member: Member; onSave: (member: Member) => void }) {
  const [image, setImage] = useState(member.memberImage);
  const [changingPassword, setChangingPassword] = useState(false);
  const [status, setStatus] = useState<{ severity: 'error' | 'success'; message: string } | null>(null);
  const [loadingImage, setLoadingImage] = useState(false);

  async function chooseImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!imageAllowed(file)) {
      setStatus({ severity: 'error', message: 'Choose a JPEG or PNG up to 2 MB.' });
      return;
    }
    setLoadingImage(true);
    try {
      setImage(await readImage(file));
      setStatus(null);
    } catch {
      setStatus({ severity: 'error', message: 'The image could not be opened.' });
    } finally {
      setLoadingImage(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const nickname = String(form.get('memberNick') ?? '').trim();
    if (!nickname) {
      setStatus({ severity: 'error', message: 'Enter a nickname to continue.' });
      return;
    }
    onSave({ ...member, memberNick: nickname, memberAddress: String(form.get('memberAddress') ?? '').trim(), memberImage: image });
    setStatus({ severity: 'success', message: 'Demo profile updated.' });
    setChangingPassword(false);
  }

  return (
    <form className="form-stack profile-form" onSubmit={submit}>
      <div className="profile-photo">
        <Avatar src={image || undefined} alt={member.memberNick} sx={{ width: 66, height: 66 }}>{member.memberNick.charAt(0)}</Avatar>
        <Button component="label" variant="outlined" startIcon={<Upload size={17} />}>
          Choose photo
          <input className="visually-hidden" type="file" aria-label="Choose profile photo" accept="image/jpeg,image/png" onChange={chooseImage} />
        </Button>
      </div>
      <TextField required name="memberNick" label="Nickname" defaultValue={member.memberNick} />
      <TextField name="memberAddress" label="Address" defaultValue={member.memberAddress} />
      <Button className="profile-password" onClick={() => setChangingPassword(!changingPassword)}>{changingPassword ? 'Cancel password change' : 'Change password'}</Button>
      {changingPassword && <>
        <TextField required name="currentPassword" type="password" label="Current password (demo)" autoComplete="off" />
        <TextField required name="newPassword" type="password" label="New password (demo)" autoComplete="new-password" />
      </>}
      {status && <Alert severity={status.severity}>{status.message}</Alert>}
      <Button variant="contained" type="submit" disabled={loadingImage}>Save demo profile</Button>
    </form>
  );
}

export function ProfilePage({ member, onSignIn, onSignOut, onSave }: { member: Member | null; onSignIn: () => void; onSignOut: () => void; onSave: (member: Member) => void }) {
  return (
    <div className="container page-section">
      <h1>Your account.</h1>
      <p className="page-intro">Manage your profile and view your stays.</p>
      {member ? <>
        <AccountNav />
        <ProfileForm key={member._id} member={member} onSave={onSave} />
        <div className="account-actions">
          {member.memberType === 'ADMIN' && <Button component={Link} to="/admin">Admin preview</Button>}
          <Button onClick={onSignOut} startIcon={<LogOut size={17} />}>Sign out</Button>
        </div>
      </> : <SignInRequired onSignIn={onSignIn} />}
    </div>
  );
}

export function OrdersPage({ member, orders, onSignIn }: { member: Member | null; orders: Order[]; onSignIn: () => void }) {
  return (
    <div className="container page-section">
      <h1>My stays.</h1>
      <p className="page-intro">See the details of your demo purchases.</p>
      {member ? <>
        <AccountNav />
        {orders.length
          ? <div className="orders-list">{orders.map((order) => (
              <article className="order-card" key={order._id}>
                <div><span className="eyebrow">ROOM {order.orderRoomInfo.roomNumber}</span><h2>{order.orderRoomInfo.roomName}</h2><p>{roomTypes[order.orderRoomInfo.roomType]}</p></div>
                <div><span><CalendarDays size={17} /> {order.checkInDate && order.checkOutDate ? `${displayDate(order.checkInDate)} – ${displayDate(order.checkOutDate)}` : 'Stay dates unavailable'}</span><strong>{won.format(order.amount)}</strong></div>
              </article>
            ))}</div>
          : <EmptyState icon={<ClipboardList size={30} />} title="No stays yet" text={`Your purchases as ${member.memberNick || demoGuest.memberNick} will show up here.`} action={<BrowseRoomsButton />} />}
      </> : <SignInRequired onSignIn={onSignIn} />}
    </div>
  );
}
