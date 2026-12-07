export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href="/" className="brand-link">
          <img src="/favicon.svg" alt="" className="brand-mark" width="40" height="40" />
          <span className="brand-text">
            <span className="brand-name">Sound of Ibiza</span>
            <span className="brand-tagline">Audio Systems &amp; Logistics</span>
          </span>
        </a>
        <nav className="header-nav">
          <a href="/wedding-sound-system-rental" className="header-link">Weddings</a>
          <a href="/speaker-and-microphone-rental" className="header-link">Speaker Rentals</a>
          <a href="/#rental-form" className="header-cta">Get a Quote</a>
        </nav>
      </div>
    </header>
  );
}
