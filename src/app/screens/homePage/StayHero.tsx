import Button from "@mui/material/Button";
import {
  ArrowForwardIcon,
  LocationOnOutlinedIcon,
} from "../../components/icons";
import { Link } from "react-router-dom";
import { StaySearch } from "./StaySearch";

export function MainBanner() {
  return (
    <section className="hero-shell" aria-labelledby="hero-title">
      <div className="hero">
        <img
          className="hero-photo"
          src="/images/coast.jpg"
          alt=""
          fetchPriority="high"
        />
        <div className="hero-content">
          <span className="hero-location">
            <LocationOnOutlinedIcon style={{ fontSize: 17 }} /> BUSAN, SOUTH
            KOREA
          </span>
          <h1 id="hero-title">
            A little closer
            <br />
            <em>to the sea.</em>
          </h1>
          <p>
            A quiet coastal retreat on the edge of Busan. Wake up to the water
            and take the day at your own pace.
          </p>
          <Button
            component={Link}
            to="/rooms"
            endIcon={<ArrowForwardIcon style={{ fontSize: 18 }} />}
            className="hero-link"
          >
            Explore the rooms
          </Button>
        </div>
      </div>
      <StaySearch />
    </section>
  );
}
