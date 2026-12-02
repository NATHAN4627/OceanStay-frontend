import Button from "@mui/material/Button";
import { LocationOnOutlinedIcon, NorthEastIcon } from "../../components/icons";
import { Link } from "react-router-dom";

export function CoastalStory() {
  return (
    <section className="container home-about" aria-labelledby="about-title">
      <img
        src="/images/coast.jpg"
        loading="lazy"
        alt="A pine-covered headland above the sea"
      />
      <div>
        <div className="eyebrow">
          <LocationOnOutlinedIcon style={{ fontSize: 17 }} /> THE COAST OF YEOSU
        </div>
        <h2 id="about-title">
          Make time
          <br />
          for the tide.
        </h2>
        <p>
          Follow the rocky shoreline, find a spot for coffee, then head back to
          a room with a view of the water.
        </p>
        <Button
          component={Link}
          to="/about"
          endIcon={<NorthEastIcon style={{ fontSize: 18 }} />}
        >
          About OceanStay
        </Button>
      </div>
    </section>
  );
}
