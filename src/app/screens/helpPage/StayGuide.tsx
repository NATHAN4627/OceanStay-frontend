import Button from '@mui/material/Button';
import { ArrowForwardIcon } from '../../components/icons';
import { Link } from 'react-router-dom';

export function StayGuide() {
  return (
    <section className="help-section help-stay" aria-labelledby="help-stay-title">
      <div>
        <h2 id="help-stay-title">Check-in and check-out</h2>
        <p>Choose a check-out date after your check-in date. The confirmed dates and room price appear in My stays.</p>
      </div>
      <Button component={Link} to="/rooms" variant="contained" endIcon={<ArrowForwardIcon style={{ fontSize: 17 }} />}>Browse rooms</Button>
    </section>
  );
}
