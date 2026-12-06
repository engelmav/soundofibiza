import "./landingpage.css";

export default function HomePage() {
  return (
    <>
      <header className="header-navbar">
        <div className="navbar-container">
          <a href="#" className="brand-link">
            <div className="brand-mark">
              <img
                alt="Sound icon"
                src="https://api.iconify.design/lucide-waveform.svg?color=%23FFFFFF"
                className="brand-icon"
              />
            </div>
            <div className="brand-text">
              <span className="brand-name">Sound of Ibiza</span>
              <span className="brand-tagline">
                Audio Systems &amp; Logistics
              </span>
            </div>
          </a>
          <nav className="nav-menu">
            <a href="#services" className="nav-link">
              Services
            </a>
            <a href="#portfolio" className="nav-link">
              Portfolio
            </a>
            <a href="#about" className="nav-link">
              About
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
            <div className="nav-cta-group">
              <a href="#contact" className="gjs-t-button secondary-cta">
                Get a Quote
              </a>
              <a href="#contact" className="gjs-t-button primary-cta">
                Book Now
              </a>
            </div>
          </nav>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-media-wrapper">
          <img
            alt="Nightclub sound system"
            src="https://app.grapesjs.com/api/assets/random-image?query=%22nightclub%20sound%20system%22&w=1600&h=560"
            className="hero-background-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="gjs-t-h1 hero-title">
              Elevate Every Event with Precision Sound
            </h1>
            <p className="hero-subtitle">
              Rentals, setup, delivery, and professional sound tuning for event
              planners, launch parties, and corporate events. Nightclub-grade
              audio, engineered for impact.
            </p>
            <div className="hero-cta-group">
              <a href="#services" className="gjs-t-button hero-cta-primary">
                <img
                  src="https://api.iconify.design/lucide-rocket.svg?color=%23FFFFFF"
                  alt="rocket icon"
                  className="hero-cta-icon"
                />
                Explore Services
              </a>
              <a href="#contact" className="gjs-t-button hero-cta-secondary">
                <img
                  src="https://api.iconify.design/lucide-calendar.svg?color=%23E6E6F2"
                  alt="calendar icon"
                  className="hero-cta-icon"
                />
                Check Availability
              </a>
            </div>
            <div className="hero-feature-badges">
              <div className="badge">
                <span className="badge-dot"></span>
                <span className="badge-text">Same-day delivery</span>
              </div>
              <div className="badge">
                <span className="badge-dot"></span>
                <span className="badge-text">Venue calibration</span>
              </div>
              <div className="badge">
                <span className="badge-dot"></span>
                <span className="badge-text">Corporate-grade compliance</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="about-container">
          <div className="about-grid">
            <div className="about-text-block">
              <h2 className="gjs-t-h2 about-title">
                Sound of Ibiza — Precision Meets Pulse
              </h2>
              <p className="about-paragraph">
                We deliver nightclub-grade audio systems engineered for clarity,
                punch, and consistency. From intimate launch parties to large
                corporate events, our team handles rentals, logistics, setup,
                and professional sound tuning—ensuring your message is heard and
                felt.
              </p>
              <ul className="about-bullets">
                <li className="about-bullet-item">
                  <img
                    src="https://api.iconify.design/lucide-badge-check.svg?color=%23A855F7"
                    alt="check icon"
                    className="about-bullet-icon"
                  />
                  <span className="about-bullet-text">
                    Audio-obsessed engineers dedicated to delivering impactful
                    sound
                  </span>
                </li>
                <li className="about-bullet-item">
                  <img
                    src="https://api.iconify.design/lucide-truck.svg?color=%230EA5E9"
                    alt="truck icon"
                    className="about-bullet-icon"
                  />
                  <span className="about-bullet-text">
                    White-glove delivery and rapid load-in/load-out
                  </span>
                </li>
                <li className="about-bullet-item">
                  <img
                    src="https://api.iconify.design/lucide-sliders.svg?color=%23EC4899"
                    alt="sliders icon"
                    className="about-bullet-icon"
                  />
                  <span className="about-bullet-text">
                    Room tuning, time alignment, and SPL management
                  </span>
                </li>
              </ul>
              <div className="about-cta-group">
                <a href="#contact" className="gjs-t-button about-cta-primary">
                  <img
                    src="https://api.iconify.design/lucide-message-square.svg?color=%23FFFFFF"
                    alt="message icon"
                    className="about-cta-icon"
                  />
                  Request a Proposal
                </a>
                <a
                  href="#portfolio"
                  className="gjs-t-button about-cta-secondary"
                >
                  See Our Work
                </a>
              </div>
            </div>
            <div className="about-media-block">
              <img
                alt="Engineer tuning audio at event"
                src="https://app.grapesjs.com/api/assets/random-image?query=%22audio%20engineer%20concert%22&w=1000&h=420"
                loading="lazy"
                className="about-image"
              />
              <div className="about-media-overlay"></div>
              <div className="about-media-caption">
                <span className="caption-text">
                  Live venue calibration using SMAART &amp; RTA
                </span>
                <span className="caption-badge">Pro Tuning</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="services-section">
        <div className="services-container">
          <div className="services-header">
            <div className="services-title-block">
              <h2 className="gjs-t-h2 services-title">Services</h2>
              <p className="services-subtitle">
                From rental logistics to precision tuning—designed for flawless
                execution.
              </p>
            </div>
            <a href="#contact" className="gjs-t-button services-header-cta">
              Build a Package
            </a>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-header">
                <img
                  src="https://api.iconify.design/lucide-speaker.svg?color=%230EA5E9"
                  alt="speaker icon"
                  className="service-icon"
                />
                <h3 className="service-title">Audio Rentals</h3>
              </div>
              <p className="service-description">
                Premium speakers, subwoofers, line arrays, mixers, wireless
                mics, DJ controllers, and monitors—curated for events from 50 to
                2000 attendees.
              </p>
              <ul className="service-features">
                <li className="service-feature-item">
                  <span className="feature-dot"></span>Brand options: d&amp;b,
                  L-Acoustics, QSC, Pioneer DJ
                </li>
                <li className="service-feature-item">
                  <span className="feature-dot"></span>Quick swap and redundancy
                  on critical paths
                </li>
              </ul>
              <div className="service-actions">
                <a href="#contact" className="gjs-t-button service-button">
                  Quote
                </a>
                <a href="#portfolio" className="service-link">
                  See examples
                </a>
              </div>
            </div>
            <div className="service-card">
              <div className="service-header">
                <img
                  src="https://api.iconify.design/lucide-wrench.svg?color=%23A855F7"
                  alt="wrench icon"
                  className="service-icon"
                />
                <h3 className="service-title">Setup &amp; Engineering</h3>
              </div>
              <p className="service-description">
                End-to-end rigging, cabling, and FOH/monitor engineering. We
                coordinate with venue ops and your event team for seamless
                integration.
              </p>
              <ul className="service-features">
                <li className="service-feature-item">
                  <span className="feature-dot"></span>CAD layouts and stage
                  plots provided
                </li>
                <li className="service-feature-item">
                  <span className="feature-dot"></span>Power distribution and
                  cable management
                </li>
              </ul>
              <div className="service-actions">
                <a href="#contact" className="gjs-t-button service-button">
                  Schedule
                </a>
                <a href="#portfolio" className="service-link">
                  See setups
                </a>
              </div>
            </div>
            <div className="service-card">
              <div className="service-header">
                <img
                  src="https://api.iconify.design/lucide-truck.svg?color=%23EC4899"
                  alt="truck icon"
                  className="service-icon"
                />
                <h3 className="service-title">Delivery &amp; Logistics</h3>
              </div>
              <p className="service-description">
                Reliable transport, timed arrivals, and on-site coordination. We
                handle permits, access, and overnight storage when needed.
              </p>
              <ul className="service-features">
                <li className="service-feature-item">
                  <span className="feature-dot"></span>Coverage across major
                  metros and venues
                </li>
                <li className="service-feature-item">
                  <span className="feature-dot"></span>Load-in/out crews and
                  stagehands available
                </li>
              </ul>
              <div className="service-actions">
                <a href="#contact" className="gjs-t-button service-button">
                  Plan Delivery
                </a>
                <a href="#portfolio" className="service-link">
                  Routes
                </a>
              </div>
            </div>
            <div className="service-card">
              <div className="service-header">
                <img
                  src="https://api.iconify.design/lucide-equalizer.svg?color=%2321D47C"
                  alt="equalizer icon"
                  className="service-icon"
                />
                <h3 className="service-title">Professional Sound Tuning</h3>
              </div>
              <p className="service-description">
                Precision tuning with measurement mics, RTA, and phase alignment
                for uniform coverage and impactful low end—without fatigue.
              </p>
              <ul className="service-features">
                <li className="service-feature-item">
                  <span className="feature-dot"></span>Per-zone EQ and delay
                  matrices for complex rooms
                </li>
                <li className="service-feature-item">
                  <span className="feature-dot"></span>Artist/DJ soundcheck and
                  FOH balancing
                </li>
              </ul>
              <div className="service-actions">
                <a href="#contact" className="gjs-t-button service-button">
                  Calibrate Venue
                </a>
                <a href="#portfolio" className="service-link">
                  Before/After
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="portfolio-section">
        <div className="portfolio-container">
          <div className="portfolio-header">
            <div className="portfolio-title-block">
              <h2 className="gjs-t-h2 portfolio-title">Recent Events</h2>
              <p className="portfolio-subtitle">
                Corporate events, celebrations, and weddings.
              </p>
            </div>
            <div className="portfolio-filters">
              <button type="button" className="gjs-t-button filter-button">
                All
              </button>
              <button type="button" className="gjs-t-button filter-button">
                Corporate
              </button>
              <button type="button" className="gjs-t-button filter-button">
                Weddings
              </button>
            </div>
          </div>
          <div className="portfolio-grid">
            <article className="portfolio-card">
              <div className="portfolio-media">
                <img alt="Corporate beach party setup" src="/beach-party.jpg" loading="lazy" className="portfolio-image" />
                <div className="portfolio-label">Corporate</div>
              </div>
              <div className="portfolio-content">
                <h3 className="portfolio-title">Corporate Beach Party — Brielle, NJ</h3>
                <p className="portfolio-description">Full PA with weatherproof speakers, wireless mic for toasts, and a curated playlist mixed live for a sunset celebration on the shore.</p>
                <div className="portfolio-meta">
                  <span className="portfolio-meta-item"><img src="https://api.iconify.design/lucide-map-pin.svg?color=%238A8AA0" alt="pin icon" className="meta-icon" />{" "}Brielle, NJ</span>
                  <span className="portfolio-meta-item"><img src="https://api.iconify.design/lucide-users.svg?color=%238A8AA0" alt="users icon" className="meta-icon" />{" "}60 guests</span>
                </div>
              </div>
            </article>
            <article className="portfolio-card">
              <div className="portfolio-media">
                <img alt="Company anniversary celebration" src="/berkeley-heights.jpg" loading="lazy" className="portfolio-image" />
                <div className="portfolio-label">Corporate</div>
              </div>
              <div className="portfolio-content">
                <h3 className="portfolio-title">Company Anniversary — Berkeley Heights, NJ</h3>
                <p className="portfolio-description">Dual-zone audio with background music during dinner and dance-floor energy for the afterparty, plus wireless lavs for speeches.</p>
                <div className="portfolio-meta">
                  <span className="portfolio-meta-item"><img src="https://api.iconify.design/lucide-map-pin.svg?color=%238A8AA0" alt="pin icon" className="meta-icon" />{" "}Berkeley Heights, NJ</span>
                  <span className="portfolio-meta-item"><img src="https://api.iconify.design/lucide-users.svg?color=%238A8AA0" alt="users icon" className="meta-icon" />{" "}100 guests</span>
                </div>
              </div>
            </article>
            <article className="portfolio-card">
              <div className="portfolio-media">
                <img alt="Birthday party audio setup" src="/dover-nj.jpg" loading="lazy" className="portfolio-image" />
                <div className="portfolio-label">Celebration</div>
              </div>
              <div className="portfolio-content">
                <h3 className="portfolio-title">75th Birthday — Dover, NJ</h3>
                <p className="portfolio-description">Intimate setup with crystal-clear speech reinforcement, elegant background music, and a wireless mic for family tributes.</p>
                <div className="portfolio-meta">
                  <span className="portfolio-meta-item"><img src="https://api.iconify.design/lucide-map-pin.svg?color=%238A8AA0" alt="pin icon" className="meta-icon" />{" "}Dover, NJ</span>
                  <span className="portfolio-meta-item"><img src="https://api.iconify.design/lucide-users.svg?color=%238A8AA0" alt="users icon" className="meta-icon" />{" "}30 guests</span>
                </div>
              </div>
            </article>
            <article className="portfolio-card">
              <div className="portfolio-media">
                <img alt="Wedding reception audio" src="https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?w=800&h=400&fit=crop" loading="lazy" className="portfolio-image" />
                <div className="portfolio-label">Wedding</div>
              </div>
              <div className="portfolio-content">
                <h3 className="portfolio-title">Wedding — Union, NJ</h3>
                <p className="portfolio-description">Ceremony and reception coverage with separate zones, cordless mics for vows, and seamless transitions from cocktail hour to dance floor.</p>
                <div className="portfolio-meta">
                  <span className="portfolio-meta-item"><img src="https://api.iconify.design/lucide-map-pin.svg?color=%238A8AA0" alt="pin icon" className="meta-icon" />{" "}Union, NJ</span>
                  <span className="portfolio-meta-item"><img src="https://api.iconify.design/lucide-users.svg?color=%238A8AA0" alt="users icon" className="meta-icon" />{" "}50 guests</span>
                </div>
              </div>
            </article>
          </div>
          <div className="testimonials-wrapper">
            <div className="testimonial-card">
              <div className="testimonial-header">
                <img
                  alt="Event planner portrait"
                  src="https://app.grapesjs.com/api/assets/random-image?query=%22event%20planner%20portrait%22&w=200&h=200"
                  loading="lazy"
                  className="testimonial-avatar"
                />
                <div className="testimonial-meta">
                  <span className="testimonial-name">Ava Thompson</span>
                  <span className="testimonial-role">
                    Senior Event Producer
                  </span>
                </div>
              </div>
              <p className="testimonial-quote">
                Flawless execution. Their tuning made speeches crystal clear and
                the afterparty hit hard without overpowering the room.
              </p>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-header">
                <img
                  alt="Corporate AV manager portrait"
                  src="https://app.grapesjs.com/api/assets/random-image?query=%22corporate%20manager%20portrait%22&w=200&h=200"
                  loading="lazy"
                  className="testimonial-avatar"
                />
                <div className="testimonial-meta">
                  <span className="testimonial-name">Marcus Reed</span>
                  <span className="testimonial-role">Corporate AV Manager</span>
                </div>
              </div>
              <p className="testimonial-quote">
                On-time, compliant, and technically excellent. They integrated
                seamlessly with our venue&apos;s systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="booking-section">
        <div className="booking-container">
          <div className="booking-header">
            <div className="booking-title-block">
              <h2 className="gjs-t-h2 booking-title">Booking &amp; Contact</h2>
              <p className="booking-subtitle">
                Tell us about your event. We&apos;ll propose an optimized audio
                solution.
              </p>
            </div>
            <div className="booking-badges">
              <span className="badge">Response within 24h</span>
              <span className="badge">Insured &amp; certified</span>
            </div>
          </div>
          <div className="booking-grid">
            <form method="post" action="#" className="booking-form">
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="name" className="form-label">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="Jane Doe"
                    className="form-input"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="jane@company.com"
                    className="form-input"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="date" className="form-label">
                    Event Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="city" className="form-label">
                    City
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    placeholder="Los Angeles"
                    className="form-input"
                  />
                </div>
              </div>
              <div className="form-field">
                <span className="form-label">Services Needed</span>
                <div className="checkbox-group">
                  <label className="checkbox-item">
                    <input
                      type="checkbox"
                      name="services"
                      value="rentals"
                      className="checkbox-input"
                    />
                    <span className="custom-checkbox"></span>
                    <span className="checkbox-label">Audio Rentals</span>
                  </label>
                  <label className="checkbox-item">
                    <input
                      type="checkbox"
                      name="services"
                      value="setup"
                      className="checkbox-input"
                    />
                    <span className="custom-checkbox"></span>
                    <span className="checkbox-label">
                      Setup &amp; Engineering
                    </span>
                  </label>
                  <label className="checkbox-item">
                    <input
                      type="checkbox"
                      name="services"
                      value="delivery"
                      className="checkbox-input"
                    />
                    <span className="custom-checkbox"></span>
                    <span className="checkbox-label">
                      Delivery &amp; Logistics
                    </span>
                  </label>
                  <label className="checkbox-item">
                    <input
                      type="checkbox"
                      name="services"
                      value="tuning"
                      className="checkbox-input"
                    />
                    <span className="custom-checkbox"></span>
                    <span className="checkbox-label">
                      Professional Sound Tuning
                    </span>
                  </label>
                </div>
              </div>
              <div className="form-field">
                <span className="form-label">Event Type</span>
                <div className="radio-group">
                  <label className="radio-item">
                    <input
                      type="radio"
                      name="type"
                      value="launch"
                      className="radio-input"
                    />
                    <span className="custom-radio"></span>
                    <span className="radio-label">Launch</span>
                  </label>
                  <label className="radio-item">
                    <input
                      type="radio"
                      name="type"
                      value="corporate"
                      className="radio-input"
                    />
                    <span className="custom-radio"></span>
                    <span className="radio-label">Corporate</span>
                  </label>
                  <label className="radio-item">
                    <input
                      type="radio"
                      name="type"
                      value="nightlife"
                      className="radio-input"
                    />
                    <span className="custom-radio"></span>
                    <span className="radio-label">Nightlife</span>
                  </label>
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="message" className="form-label">
                  Event Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Venue, expected attendance, program flow, DJ/artist needs, etc."
                  className="form-textarea"
                ></textarea>
              </div>
              <div className="form-actions">
                <div className="consent-group">
                  <label className="checkbox-item">
                    <input
                      type="checkbox"
                      name="consent"
                      value="yes"
                      required
                      className="checkbox-input"
                    />
                    <span className="custom-checkbox"></span>
                    <span className="checkbox-label">
                      I agree to be contacted regarding this inquiry.
                    </span>
                  </label>
                </div>
                <button type="submit" className="gjs-t-button submit-button">
                  <img
                    src="https://api.iconify.design/lucide-send.svg?color=%23FFFFFF"
                    alt="send icon"
                    className="submit-icon"
                  />
                  Send Request
                </button>
              </div>
            </form>
            <aside className="contact-sidebar">
              <div className="contact-card">
                <div className="contact-icon-wrapper">
                  <img
                    src="https://api.iconify.design/lucide-phone-call.svg?color=%23E6E6F2"
                    alt="phone icon"
                    className="contact-icon"
                  />
                </div>
                <div className="contact-content">
                  <span className="contact-title">Talk to an Engineer</span>
                  <a href="tel:+18005550123" className="contact-link">
                    +1 (800) 555-0123
                  </a>
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-icon-wrapper">
                  <img
                    src="https://api.iconify.design/lucide-mail.svg?color=%23E6E6F2"
                    alt="mail icon"
                    className="contact-icon"
                  />
                </div>
                <div className="contact-content">
                  <span className="contact-title">Email</span>
                  <a
                    href="mailto:hello@soundofibiza.com"
                    className="contact-link"
                  >
                    hello@soundofibiza.com
                  </a>
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-icon-wrapper">
                  <img
                    src="https://api.iconify.design/lucide-map-pin.svg?color=%23E6E6F2"
                    alt="map pin icon"
                    className="contact-icon"
                  />
                </div>
                <div className="contact-content">
                  <span className="contact-title">Headquarters</span>
                  <span className="contact-address">Newark, NJ</span>
                </div>
              </div>
              <div className="social-links">
                <a href="#" className="gjs-t-button social-link">
                  <img
                    src="https://api.iconify.design/lucide-instagram.svg?color=%23E6E6F2"
                    alt="instagram icon"
                    className="social-icon"
                  />
                </a>
                <a href="#" className="gjs-t-button social-link">
                  <img
                    src="https://api.iconify.design/lucide-linkedin.svg?color=%23E6E6F2"
                    alt="linkedin icon"
                    className="social-icon"
                  />
                </a>
                <a href="#" className="gjs-t-button social-link">
                  <img
                    src="https://api.iconify.design/lucide-facebook.svg?color=%23E6E6F2"
                    alt="facebook icon"
                    className="social-icon"
                  />
                </a>
                <a href="#" className="gjs-t-button social-link">
                  <img
                    src="https://api.iconify.design/lucide-youtube.svg?color=%23E6E6F2"
                    alt="youtube icon"
                    className="social-icon"
                  />
                </a>
              </div>
              <div className="support-note">
                <div className="support-row">
                  <img
                    src="https://api.iconify.design/lucide-clock.svg?color=%23E6E6F2"
                    alt="clock icon"
                    className="support-icon"
                  />
                  <span className="support-text">
                    Support hours: 8am–10pm local, 7 days a week
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <footer className="footer-section">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-brand-row">
                <div className="footer-brand-mark">
                  <img
                    alt="sound icon"
                    src="https://api.iconify.design/lucide-waveform.svg?color=%23FFFFFF"
                    className="footer-brand-icon"
                  />
                </div>
                <span className="footer-brand-name">Sound of Ibiza</span>
              </div>
              <p className="footer-brand-text">
                Nightclub-grade audio for professional events. Rentals, setup,
                delivery, and expert tuning—engineered for impact.
              </p>
            </div>
            <div className="footer-links">
              <span className="footer-column-title">Quick Links</span>
              <a href="#services" className="footer-link-item">
                Services
              </a>
              <a href="#portfolio" className="footer-link-item">
                Portfolio
              </a>
              <a href="#about" className="footer-link-item">
                About
              </a>
              <a href="#contact" className="footer-link-item">
                Contact
              </a>
            </div>
            <div className="footer-contact">
              <span className="footer-column-title">Contact</span>
              <a href="tel:+18005550123" className="footer-contact-item">
                +1 (917) 655-7273
              </a>
              <a
                href="mailto:hello@soundofibiza.com"
                className="footer-contact-item"
              >
                hello@soundofibiza.com
              </a>
              <span className="footer-contact-item">
                Ibiza Town, ES — LA, NYC service hubs
              </span>
            </div>
            <div className="footer-newsletter">
              <span className="footer-column-title">Stay in the Mix</span>
              <form method="get" action="#" className="footer-newsletter-form">
                <input
                  type="email"
                  placeholder="Your email"
                  className="newsletter-input"
                />
                <button
                  type="submit"
                  className="gjs-t-button newsletter-button"
                >
                  Subscribe
                </button>
              </form>
              <span className="newsletter-note">
                We send occasional updates on availability, gear additions, and
                case studies.
              </span>
            </div>
          </div>
          <div className="footer-bottom">
            <span className="footer-copyright">
              © 2025 Sound of Ibiza. All rights reserved.
            </span>
            <div className="footer-legal-links">
              <a href="#" className="footer-legal-link">
                Privacy
              </a>
              <a href="#" className="footer-legal-link">
                Terms
              </a>
              <a href="#" className="footer-legal-link">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
