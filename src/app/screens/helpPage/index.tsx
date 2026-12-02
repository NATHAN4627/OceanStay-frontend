import { HelpOutlineIcon } from "../../components/icons";
import { AboutSection } from "./AboutSection";
import { FaqSection } from "./FaqSection";
import { StayGuide } from "./StayGuide";
import "../../css/help.css";

export function HelpPage() {
  return (
    <div className="container page-section help-page">
      <div className="eyebrow">
        <HelpOutlineIcon style={{ fontSize: 18 }} /> HELP
      </div>
      <h1>How can we help?</h1>
      <p className="page-intro">
        Find answers about stays, saved rooms, and your account.
      </p>
      <AboutSection />
      <FaqSection />
      <StayGuide />
    </div>
  );
}
