import RentalForm from '../RentalForm';

const TITLE = 'Audio & Speaker Rental in New Brunswick, NJ | Sound of Ibiza';
const DESCRIPTION =
  'Speaker, subwoofer and microphone rental delivered to New Brunswick, NJ. Party-ready sound for house parties, student events and weddings from $120 per night.';
const PATH = '/audio-rental-new-brunswick-nj';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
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

const FAQ = [
  {
    q: 'Do you deliver audio rentals to New Brunswick, NJ?',
    a: 'Yes. We are based in North Plainfield, a short drive from New Brunswick, and we deliver and set up at your location.',
  },
  {
    q: 'Can I rent a speaker for a house party?',
    a: 'Yes. Two Mackie Thump speakers with Bluetooth cover a party of around 20 people. For 30 or more, add the 18" subwoofer.',
  },
  {
    q: 'How much does a speaker rental cost?',
    a: 'The main speaker setup is $120 per night. Adding the 18" subwoofer is an additional $299.',
  },
  {
    q: 'Do I need to know how to set it up?',
    a: 'No. We deliver, set up and configure the system, and show you how to use it. Bluetooth is included, so you can play music from your phone.',
  },
  {
    q: 'Do you rent microphones?',
    a: 'Yes, wired and wireless microphones and mixers are available for speeches, announcements or DJ equipment.',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

const linkStyle = { color: '#3b82f6', textDecoration: 'underline' };
const h3Style = { color: '#e0e0e0', textAlign: 'center', fontWeight: 400 };

export default function AudioRentalNewBrunswickPage() {
  return (
    <div className="container service-page" style={{ maxWidth: '640px' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <h1>Audio and Speaker Rental in New Brunswick, NJ</h1>

      <p>
        Sound of Ibiza rents speakers, subwoofers and microphones for events in New Brunswick
        and the surrounding area. We are based in North Plainfield, a short drive away, and we
        bring the equipment to you, set it up and show you how it works.
      </p>

      <section>
        <h2>Sound for house parties, student events and weddings</h2>
        <p>
          Whether you are hosting a house party, a student organization event, a graduation
          celebration, a birthday or a wedding, a rented sound system is cheaper and simpler than
          buying one or hiring a DJ. You pick the date, we handle the setup.
        </p>
      </section>

      <section>
        <h2>Equipment</h2>
        <p>
          We use Mackie Thump speakers for full-range, impactful sound. For bigger rooms and
          parties that want real bass, we also offer an 18" subwoofer. Speakers and subwoofer
          come with stands and Bluetooth, so you can play music straight from your phone.
        </p>
        <p>
          Wired and wireless microphones and mixers are available for speeches, announcements,
          or DJ controllers and decks.
        </p>
      </section>

      <section>
        <h2>Which setup fits your event</h2>
        <p>
          Around 20 people: two Mackie Thump speakers. Beyond 30 people: add the 18" subwoofer.
        </p>
      </section>

      <section>
        <h2>Delivery and setup in New Brunswick</h2>
        <p>
          Delivery and setup are free. Our audio engineers configure the system at your event
          location and walk you through using it. See our{' '}
          <a href="/how-to-use-our-subwoofer" style={linkStyle}>
            subwoofer guide
          </a>{' '}
          for a preview.
        </p>
      </section>

      <section>
        <h2>Pricing</h2>
        <p>
          The main speakers are $120 per night. Adding the subwoofer is an additional $299.
        </p>
      </section>

      <section>
        <h2>New Brunswick audio rental questions</h2>
        {FAQ.map(({ q, a }) => (
          <div key={q}>
            <h3 style={h3Style}>{q}</h3>
            <p>{a}</p>
          </div>
        ))}
      </section>

      <p>
        More detail on equipment is on our{' '}
        <a href="/speaker-and-microphone-rental" style={linkStyle}>
          speaker and microphone rental
        </a>{' '}
        page. Planning a wedding? See{' '}
        <a href="/wedding-sound-system-rental" style={linkStyle}>
          wedding sound system rental
        </a>
        .
      </p>

      <h2>Request a quote</h2>
      <RentalForm />
    </div>
  );
}
