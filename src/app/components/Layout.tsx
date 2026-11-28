import { useState } from 'react';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import { ArrowUpRight, Heart, MapPin, Menu, UserRound, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import type { Member } from '../../lib/types';

const pages = [
  { label: 'Home', path: '/' },
  { label: 'Rooms', path: '/rooms' },
  { label: 'About', path: '/about' },
];

function Brand() {
  return <Link to="/" className="brand" aria-label="OceanStay home"><img src="/images/logo.png" alt="OceanStay" width="656" height="112" /></Link>;
}

export function Header({ member, onSignIn }: { member: Member | null; onSignIn: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container navigation">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {pages.map(({ label, path }) => <NavLink end={path === '/'} to={path} key={path}>{label}</NavLink>)}
        </nav>
        <div className="navigation-actions">
          <IconButton className="header-heart" component={Link} to="/favorites" aria-label="Saved rooms"><Heart size={19} strokeWidth={1.7} /></IconButton>
          {member
            ? <Button className="header-signin" component={Link} to="/profile" startIcon={<UserRound size={16} />}>Account</Button>
            : <Button className="header-signin" onClick={onSignIn} startIcon={<UserRound size={16} />}>Sign in</Button>}
          <IconButton className="menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={23} /></IconButton>
        </div>
      </div>
      <Drawer anchor="right" open={menuOpen} onClose={() => setMenuOpen(false)}>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <IconButton className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={22} /></IconButton>
          {pages.map(({ label, path }) => <NavLink end={path === '/'} to={path} key={path} onClick={() => setMenuOpen(false)}>{label}</NavLink>)}
          <NavLink to="/favorites" onClick={() => setMenuOpen(false)}>Saved rooms</NavLink>
          {member && <NavLink to="/orders" onClick={() => setMenuOpen(false)}>My stays</NavLink>}
          {!member && <Button variant="outlined" onClick={() => { setMenuOpen(false); onSignIn(); }}>Sign in</Button>}
        </nav>
      </Drawer>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div>
            <Brand />
            <p className="footer-location"><MapPin size={15} /> Busan, South Korea</p>
          </div>
          <nav aria-label="Footer navigation">
            <Link to="/rooms">Rooms <ArrowUpRight size={15} /></Link>
            <Link to="/about">About <ArrowUpRight size={15} /></Link>
            <Link to="/favorites">Saved rooms <ArrowUpRight size={15} /></Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} OceanStay</span>
          <Link to="/admin">Admin preview</Link>
          <span>Demo website</span>
        </div>
      </div>
    </footer>
  );
}
