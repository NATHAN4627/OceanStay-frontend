import { useState, type MouseEvent } from 'react';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import {
  AssignmentOutlinedIcon,
  KeyboardArrowDownIcon,
  LogoutIcon,
  SettingsOutlinedIcon,
  ShieldOutlinedIcon,
} from '../icons';
import { Link, useHistory } from 'react-router-dom';
import { assetUrl } from '../../../lib/images';
import type { Member } from '../../../lib/types';
import { useGlobals } from '../../hooks/useGlobals';
import { errorMessage } from '../../services/api';

export function AccountMenu({ member }: { member: Member }) {
  const { signOut } = useGlobals();
  const history = useHistory();
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  function openMenu(event: MouseEvent<HTMLButtonElement>) {
    setAnchor(event.currentTarget);
    setError('');
  }

  async function handleSignOut() {
    setBusy(true);
    try {
      await signOut();
      history.push('/');
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Button
        className="account-trigger"
        id="account-trigger"
        onClick={openMenu}
        aria-haspopup="menu"
        aria-expanded={Boolean(anchor)}
        aria-controls={anchor ? 'account-menu' : undefined}
        aria-label={`Account menu for ${member.memberNick}`}
      >
        <Avatar src={assetUrl(member.memberImage)} alt="" className="account-avatar">{member.memberNick.charAt(0)}</Avatar>
        <span>{member.memberNick}</span>
        <KeyboardArrowDownIcon style={{ fontSize: 15 }} />
      </Button>
      <Menu
        id="account-menu"
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={busy ? undefined : () => setAnchor(null)}
        slotProps={{ list: { 'aria-labelledby': 'account-trigger' } }}
      >
        <MenuItem component={Link} to="/profile" onClick={() => setAnchor(null)}><SettingsOutlinedIcon style={{ fontSize: 17 }} /> Profile</MenuItem>
        <MenuItem component={Link} to="/orders" onClick={() => setAnchor(null)}><AssignmentOutlinedIcon style={{ fontSize: 17 }} /> My stays</MenuItem>
        {member.memberType === 'ADMIN' && (
          <MenuItem component={Link} to="/admin" onClick={() => setAnchor(null)}><ShieldOutlinedIcon style={{ fontSize: 17 }} /> Admin</MenuItem>
        )}
        <MenuItem disabled={busy} onClick={handleSignOut}><LogoutIcon style={{ fontSize: 17 }} /> Sign out</MenuItem>
        {error && <Alert severity="error" className="account-menu-error">{error}</Alert>}
      </Menu>
    </>
  );
}
