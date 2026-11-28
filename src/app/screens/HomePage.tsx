import Button from '@mui/material/Button';
import { ArrowRight, ArrowUpRight, MapPin, Waves } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrowseRoomsButton, RoomGrid, type RoomListProps } from '../components/Rooms';
import { StaySearch } from '../components/StaySearch';

export function HomePage({ rooms, favorites, onFavorite }: RoomListProps) {
  return (
    <>
      <section className="hero-shell" aria-labelledby="hero-title">
        <div className="hero">
          <img className="hero-photo" src="/images/coast.jpg" alt="" fetchPriority="high" />
          <div className="hero-content">
            <span className="hero-location"><MapPin size={17} strokeWidth={1.6} /> BUSAN, SOUTH KOREA</span>
            <h1 id="hero-title">A little closer<br /><em>to the sea.</em></h1>
            <p>A quiet coastal retreat on the edge of Busan. Wake up to the water and take the day at your own pace.</p>
            <Button component={Link} to="/rooms" endIcon={<ArrowRight size={18} />} className="hero-link">Explore the rooms</Button>
          </div>
        </div>
        <StaySearch />
      </section>
      <section className="container home-rooms" aria-labelledby="rooms-title">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><Waves size={19} strokeWidth={1.65} /> ROOMS & SUITES</div>
            <h2 id="rooms-title">Find your coastal retreat.</h2>
            <p>From a quiet room for two to a suite with space for everyone.</p>
          </div>
          <Button component={Link} to="/rooms" variant="outlined" endIcon={<ArrowUpRight size={18} />} className="outline-link">View all rooms</Button>
        </div>
        {rooms.length
          ? <RoomGrid rooms={rooms.slice(0, 3)} favorites={favorites} onFavorite={onFavorite} />
          : <p className="muted">There are no rooms to display right now.</p>}
      </section>
      <section className="container home-about" aria-labelledby="about-title">
        <img src="/images/coast.jpg" loading="lazy" alt="A pine-covered headland above the sea" />
        <div>
          <div className="eyebrow"><MapPin size={17} strokeWidth={1.65} /> THE COAST OF BUSAN</div>
          <h2 id="about-title">Make time<br />for the tide.</h2>
          <p>Follow the rocky shoreline, find a spot for coffee, then head back to a room with a view of the water.</p>
          <Button component={Link} to="/about" endIcon={<ArrowUpRight size={18} />}>About OceanStay</Button>
        </div>
      </section>
    </>
  );
}

export function AboutPage() {
  return (
    <div className="container page-section about-page">
      <div className="eyebrow"><MapPin size={17} strokeWidth={1.65} /> BUSAN, SOUTH KOREA</div>
      <h1>On the coast of Busan.</h1>
      <p className="page-intro">OceanStay is a small coastal retreat with simple rooms, wide views, and space to slow down.</p>
      <img className="about-cover" src="/images/coast.jpg" alt="Low timber buildings above the rocky coast of Busan" />
      <section className="about-detail">
        <h2>Mornings by the water.</h2>
        <div><p>Open the curtains to the sea, take a walk along the coast, or settle into your room and watch the light change. Choose a double, twin, or suite depending on who’s coming along.</p><BrowseRoomsButton /></div>
      </section>
    </div>
  );
}
