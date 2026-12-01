import {
  AssignmentOutlinedIcon,
  FavoriteBorderRoundedIcon,
  SettingsOutlinedIcon,
} from "../icons";
import { NavLink } from "react-router-dom";

export function AccountNav() {
  return (
    <nav className="account-nav" aria-label="Account navigation">
      <NavLink to="/profile">
        <SettingsOutlinedIcon style={{ fontSize: 17 }} /> Profile
      </NavLink>
      <NavLink to="/orders">
        <AssignmentOutlinedIcon style={{ fontSize: 17 }} /> My stays
      </NavLink>
      <NavLink to="/favorites">
        <FavoriteBorderRoundedIcon style={{ fontSize: 17 }} /> Saved rooms
      </NavLink>
    </nav>
  );
}
