import {
  LocationOnOutlinedIcon,
  NorthEastIcon,
} from "../icons";
import { Link } from "react-router-dom";
import { Brand } from "../common/Brand";
import "../../css/footer.css";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div>
            <Brand />
            <p className="footer-location">
              <LocationOnOutlinedIcon style={{ fontSize: 15 }} /> Yeosu, South Korea
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <Link to="/rooms">
              Rooms <NorthEastIcon style={{ fontSize: 15 }} />
            </Link>
            <Link to="/about">
              About <NorthEastIcon style={{ fontSize: 15 }} />
            </Link>
            <Link to="/help">Help <NorthEastIcon style={{ fontSize: 15 }} /></Link>
            <Link to="/favorites">
              Saved rooms <NorthEastIcon style={{ fontSize: 15 }} />
            </Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} OceanStay</span>
          <Link to="/admin">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
