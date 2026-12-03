import { LocationOnOutlinedIcon } from "../../components/icons";
import { BrowseRoomsButton } from "../../components/rooms";
import { ContactSection } from "./ContactSection";

export function AboutPage() {
  return (
    <div className="container page-section about-page">
      <div className="eyebrow">
        <LocationOnOutlinedIcon style={{ fontSize: 17 }} /> YEOSU, SOUTH KOREA
      </div>
      <h1>On the coast of Yeosu.</h1>
      <p className="page-intro">
        OceanStay is a small coastal retreat with simple rooms, wide views, and
        space to slow down.
      </p>
      <img
        className="about-cover"
        src="/images/coast.jpg"
        alt="Low timber buildings above a rocky coast"
      />
      <section className="about-detail">
        <h2>Mornings by the water.</h2>
        <div>
          <p>
            Open the curtains to the sea, take a walk along the coast, or settle
            into your room and watch the light change. Choose a double, twin, or
            suite depending on who's coming along.
          </p>
          <dl className="about-hours">
            <div>
              <dt>Check-in</dt>
              <dd>
                From <time dateTime="15:00">3:00 PM</time> KST
              </dd>
            </div>
            <div>
              <dt>Check-out</dt>
              <dd>
                By <time dateTime="11:00">11:00 AM</time> KST
              </dd>
            </div>
          </dl>
          <BrowseRoomsButton />
        </div>
      </section>
      <ContactSection />
    </div>
  );
}
