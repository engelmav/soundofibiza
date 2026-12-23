import Image from 'next/image';
import RentalForm from './RentalForm';
import GoogleRating from './components/GoogleRating';
import TestimonialCarousel from './components/TestimonialCarousel';
import PhoneCTA from './components/PhoneCTA';
import RecentEvents from './components/RecentEvents';

export default function HomePage() {
  return (
    <div className="container">
      <h1>Premium Sound for Your Event</h1>
      <div className="subtitle-list">
        <a href="/wedding-sound-system-rental" className="subtitle-link">Weddings</a>
        <span className="subtitle-separator">•</span>
        <span>Corporate Events</span>
        <span className="subtitle-separator">•</span>
        <span>Parties</span>
      </div>
      <GoogleRating />
      <Image
        src="/THUMP210-210XT_3qtrR.png"
        alt="Mackie Thump Speakers on stands"
        width={300}
        height={300}
        className="speaker-image"
        priority
      />
      <p>High Quality, Pro Audio Systems</p>
      <p className="free-items">Complimentary delivery & setup at your event's location.</p>
      <p className="price" style={{ fontSize: '2rem', fontWeight: '300', letterSpacing: '1px' }}>starting at $120 per night</p>
      
      <div className="form-testimonial-wrapper">
        <div className="form-column">
          <RentalForm />
        </div>
        <div className="testimonial-column">
          <TestimonialCarousel />
        </div>
      </div>
      
      <PhoneCTA phoneNumber="917-655-7273" />
      <RecentEvents />
      <p style={{ textAlign: 'center', color: '#b0b0b0', fontSize: '0.9rem', marginTop: '2rem', fontStyle: 'italic' }}>
        Serving New Jersey and NYC
      </p>
    </div>
  );
}
