import RentalForm from '../RentalForm';

// ---------------------------------------------------------------------------
// Set READY to true when the page is complete. While false, the page is marked
// noindex so Google doesn't index an unfinished page.
// ---------------------------------------------------------------------------
const READY = false;

const TITLE = 'Wedding Sound System Rental NJ | Sound of Ibiza';
const DESCRIPTION =
  'Wedding sound system rental in North Plainfield, NJ and surrounding areas. Delivery, setup and tuning for ceremonies and receptions.';
const PATH = '/wedding-sound-system-rental';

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

export default function WeddingSoundSystemRentalPage() {
  return (
    <div className="container" style={{ maxWidth: '640px' }}>
      <h1>Wedding Sound System Rental</h1>

      <p>
        {/* TODO: Opening paragraph - what you offer for weddings, in one or two sentences */}
      </p>

      <section>
        <h2>Ceremony and reception audio</h2>
        <p>
          {/* TODO: How ceremony and reception sound differ. Who uses the mics (officiant, couple, 
               toasts), when they're used, music for reception */}
        </p>
      </section>

      <section>
        <h2>Microphones</h2>
        <p>
          {/* TODO: Which mics you provide (wireless, handheld, lapel) and how many */}
        </p>
      </section>

      <section>
        <h2>Indoor and outdoor venues</h2>
        <p>
          {/* TODO: What changes in your setup for indoor versus outdoor venues */}
        </p>
      </section>

      <section>
        <h2>Delivery, setup and teardown</h2>
        <p>
          {/* TODO: Arrival time, how long setup and teardown take, what you work around */}
        </p>
      </section>

      <section>
        <h2>What's included</h2>
        <p>
          {/* TODO: What the base price includes and what costs extra */}
        </p>
      </section>

      <section>
        <h2>DJs and bands</h2>
        <p>
          {/* TODO: Whether and how you work with DJs or bands (hookup, shared equipment) */}
        </p>
      </section>

      <section>
        <h2>A recent wedding</h2>
        <p>
          {/* TODO: Your wedding job story - town, venue type, guest count, what was asked,
               what you brought, how ceremony/reception differed, setup logistics, how it went.
               Only publish facts you can stand behind. */}
        </p>
      </section>

      <section>
        <h2>Wedding sound questions</h2>
        {/* TODO: Add FAQ entries. Example:
        <div>
          <h3 style={{ color: '#e0e0e0', textAlign: 'center', fontWeight: 400 }}>
            How early do you arrive to set up?
          </h3>
          <p>Your answer here...</p>
        </div>
        */}
      </section>

      <h2>Request a quote for your wedding</h2>
      <RentalForm />
    </div>
  );
}
