import { useEffect, useRef } from "react";
import Button from "@mui/material/Button";
import useMediaQuery from "@mui/material/useMediaQuery";
import {
  ArrowForwardIcon,
  LocationOnOutlinedIcon,
} from "../../components/icons";
import { Link } from "react-router-dom";
import { StaySearch } from "./StaySearch";

export function MainBanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)", {
    noSsr: true,
  });

  useEffect(() => {
    if (reduceMotion) videoRef.current?.pause();
  }, [reduceMotion]);

  return (
    <section className="hero-shell" aria-labelledby="hero-title">
      <div className="hero">
        <video
          ref={videoRef}
          className="hero-video"
          src="/videos/coastal-resort.mp4"
          poster="/images/coastal-resort-poster.jpg"
          autoPlay={!reduceMotion}
          preload={reduceMotion ? "none" : "metadata"}
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div className="hero-content">
          <span className="hero-location">
            <LocationOnOutlinedIcon style={{ fontSize: 17 }} /> YEOSU, SOUTH
            KOREA
          </span>
          <h1 id="hero-title">
            A little closer
            <br />
            <em>to the sea.</em>
          </h1>
          <p>
            A quiet coastal retreat on the edge of Yeosu. Wake up to the water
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
