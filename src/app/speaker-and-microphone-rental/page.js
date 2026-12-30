import RentalForm from '../RentalForm';

// ---------------------------------------------------------------------------
// Set READY to true when the page is complete. While false, the page is marked
// noindex so Google doesn't index an unfinished page.
// ---------------------------------------------------------------------------
const READY = true;

const TITLE = 'Speaker and Microphone Rental NJ | Sound of Ibiza';
const DESCRIPTION =
  'Speaker and microphone rental in North Plainfield, NJ and surrounding areas, for parties, weddings and corporate events.';
const PATH = '/speaker-and-microphone-rental';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  robots: READY ? undefined : { index: false, follow: true },
  openGraph: {
    type: 'website',
    siteName: 'Sound of Ibiza',
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    images: [
      {
        url: '/THUMP210-210XT_3qtrR.png',
        alt: 'Sound of Ibiza professional audio system',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/THUMP210-210XT_3qtrR.png'],
  },
};

const linkStyle = { color: '#3b82f6', textDecoration: 'underline' };

export default function SpeakerAndMicrophoneRentalPage() {
  return (
    <div className="container service-page" style={{ maxWidth: '640px' }}>
      <h1>Speaker and Microphone Rental</h1>

      <p>
        We rent out quality audio equipment for weddings, parties, and events. This includes
        speakers, subwoofers, Bluetooth adapters, microphones and mixers.
      </p>

      <section>
        <h2>Equipment</h2>
        <p>
          {/* TODO: List your full equipment inventory - Mackie Thump speakers, subwoofers,
               wireless mics, wired mics, mixers, stands, cables. Only list what you actually rent. */}
          We use Mackie Thump speakers for full-range, high-quality impactful sound. However, for larger venues or parties that want to impress, we also offer an 18" subwoofer.
        </p>
        <p>
          We also offer microphone (wired and wireless), and mixers for events that want to add in speaking at events or DJ controllers or decks.
        </p>
        <p>
          Our speakers and subwoofer include Bluetooth and stands.</p>
      </section>

      <section>
        <h2>What size of event each setup suits</h2>
        <p>
          Events of around 20 people can benefit from the two Mackie Thump speakers. Once you go beyond 30, adding the 18" subwoofer becomes more important.
        </p>
      </section>

      <section>
        <h2>Pickup and delivery</h2>
        <p>
          Pickup and delivery are free. This allows our audio engineers to set up and configure the sound systems and provide you with instructions on how to use them.
        </p>
      </section>

      <section>
        <h2>Pricing</h2>
        <p>
          Our main speakers are rented at $120 per night. Adding the subwoofer is an additional $299.
        </p>
      </section>

      <section>
        <h2>Recent job: birthday party at VIP Events, North Plainfield</h2>
        <p>
          We just rented two Mackie Thump 210 speakers for an engagement party at VIP Events in North Plainfield. The room sounded great and the customer was really excited about the setup.
        </p>
        <p>
          Venue:{' '}
          <a
            href="https://njvipevents.com"
            target="_blank"
            rel="noopener noreferrer"
            style={linkStyle}
          >
            VIP Events
          </a>
        </p>
      </section>

      <section>
        <h2>Vendors we met at the party</h2>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          <li style={{ textAlign: 'center', color: '#b0b0b0', marginBottom: '1rem' }}>
            <a
              href="https://thecaptureclub.co"
              target="_blank"
              rel="noopener noreferrer"
              style={linkStyle}
            >
              The Capture Club
            </a>{' '}
            — Luxury photobooth rental.
          </li>
          <li style={{ textAlign: 'center', color: '#b0b0b0', marginBottom: '1rem' }}>
            <a
              href="https://www.instagram.com/bashandbloombydiana_"
              target="_blank"
              rel="noopener noreferrer"
              style={linkStyle}
            >
              Bash &amp; Bloom by Diana
            </a>{' '}
            — Balloon decor and event styling.
          </li>
        </ul>
      </section>

      <section>
        <h2>Rental questions</h2>

        <div>
          <h3 style={{ color: '#e0e0e0', textAlign: 'center', fontWeight: 400 }}>
            Do you have Bluetooth?
          </h3>
          <p>Yes, Bluetooth is added for free for all rentals.</p>
        </div>

        <div>
          <h3 style={{ color: '#e0e0e0', textAlign: 'center', fontWeight: 400 }}>
            How big are the speakers?
          </h3>
          <p>The speakers are about 2.5 feet tall and a foot wide.</p>
        </div>

        <div>
          <h3 style={{ color: '#e0e0e0', textAlign: 'center', fontWeight: 400 }}>
            How much are the speakers per night?
          </h3>
          <p>The speakers are $120 per night.</p>
        </div>
        <div>
          <h3 style={{ color: '#e0e0e0', textAlign: 'center', fontWeight: 400 }}>
            What areas do you serve?
          </h3>
          <p>
            We serve New Jersey, New York City and Philadelphia areas, including{' '}
            <a href="/audio-rental-new-brunswick-nj" style={linkStyle}>
              New Brunswick
            </a>
            .
          </p>
        </div>
      </section>

      <h2>Request a quote</h2>
      <RentalForm />
    </div>
  );
}
