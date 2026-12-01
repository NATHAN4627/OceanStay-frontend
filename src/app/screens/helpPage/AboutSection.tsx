import Button from '@mui/material/Button';
import {
  LocationOnOutlinedIcon,
  NorthEastIcon,
} from '../../components/icons';
import { Link } from 'react-router-dom';

export function AboutSection() {
  return (
    <section className="help-about" aria-labelledby="help-about-title">
      <div>
        <span className="eyebrow"><LocationOnOutlinedIcon style={{ fontSize: 16 }} /> BUSAN, SOUTH KOREA</span>
        <h2 id="help-about-title">About OceanStay</h2>
        <p>OceanStay is a coastal retreat with double rooms, twin rooms, and suites. Compare room capacities and prices in the catalog before choosing your stay.</p>
        <Button component={Link} to="/about" endIcon={<NorthEastIcon style={{ fontSize: 17 }} />}>Explore OceanStay</Button>
      </div>
      <img src="/images/coast.jpg" alt="A rocky coastline overlooking the sea" loading="lazy" />
    </section>
  );
}
