import { LocationOnOutlinedIcon } from "../../components/icons";
import { BrowseRoomsButton } from "../../components/rooms";

export function AboutPage() {
  return (
    <div className="container page-section about-page">
      <div className="eyebrow">
        <LocationOnOutlinedIcon style={{ fontSize: 17 }} /> BUSAN, SOUTH KOREA
      </div>
      <h1>On the coast of Busan.</h1>
      <p className="page-intro">
        OceanStay is a small coastal retreat with simple rooms, wide views, and
        space to slow down.
      </p>
      <img
        className="about-cover"
        src="/images/coast.jpg"
        alt="Low timber buildings above the rocky coast of Busan"
      />
      <section className="about-detail">
        <h2>Mornings by the water.</h2>
        <div>
          <p>
            Open the curtains to the sea, take a walk along the coast, or settle
            into your room and watch the light change. Choose a double, twin, or
            suite depending on who’s coming along.
          </p>
          <BrowseRoomsButton />
        </div>
      </section>
    </div>
  );
}
