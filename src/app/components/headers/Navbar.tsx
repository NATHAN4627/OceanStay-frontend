import { useState } from "react";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import {
  CloseIcon,
  FavoriteBorderRoundedIcon,
  MenuIcon,
  PersonOutlineIcon,
} from "../icons";
import { Link, NavLink } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";
import { Brand } from "../common/Brand";
import { AccountMenu } from "./AccountMenu";
import "../../css/navbar.css";

const pages = [
  { label: "Home", path: "/" },
  { label: "Rooms", path: "/rooms" },
  { label: "About", path: "/about" },
  { label: "Help", path: "/help" },
];

export function Navbar() {
  const { authMember, checkingSession, openAuth } = useGlobals();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container navigation">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {pages.map(({ label, path }) => (
            <NavLink exact={path === "/"} to={path} key={path}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="navigation-actions">
          <IconButton
            className="header-heart"
            component={Link}
            to="/favorites"
            aria-label="Saved rooms"
          >
            <FavoriteBorderRoundedIcon style={{ fontSize: 19 }} />
          </IconButton>
          {authMember ? (
            <AccountMenu member={authMember} />
          ) : (
            <Button
              className="header-signin"
              onClick={openAuth}
              disabled={checkingSession}
              startIcon={<PersonOutlineIcon style={{ fontSize: 16 }} />}
            >
              Sign in
            </Button>
          )}
          <IconButton
            className="menu-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <MenuIcon style={{ fontSize: 23 }} />
          </IconButton>
        </div>
      </div>
      <Drawer anchor="right" open={menuOpen} onClose={() => setMenuOpen(false)}>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <IconButton
            className="mobile-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <CloseIcon style={{ fontSize: 22 }} />
          </IconButton>
          {pages.map(({ label, path }) => (
            <NavLink
              exact={path === "/"}
              to={path}
              key={path}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </NavLink>
          ))}
          <NavLink to="/favorites" onClick={() => setMenuOpen(false)}>
            Saved rooms
          </NavLink>
          {authMember && (
            <NavLink to="/orders" onClick={() => setMenuOpen(false)}>
              My stays
            </NavLink>
          )}
          {!authMember && !checkingSession && (
            <Button
              variant="outlined"
              onClick={() => {
                setMenuOpen(false);
                openAuth();
              }}
            >
              Sign in
            </Button>
          )}
        </nav>
      </Drawer>
    </header>
  );
}
