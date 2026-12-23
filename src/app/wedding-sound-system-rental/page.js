import RentalForm from '../RentalForm';

// ---------------------------------------------------------------------------
// Set READY to true when the page is complete. While false, the page is marked
// noindex so Google doesn't index an unfinished page.
// ---------------------------------------------------------------------------
const READY = true;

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
    <div className="container service-page" style={{ maxWidth: '640px' }}>
      <h1>Wedding Sound System Rental</h1>

      <p>
        {/* TODO: Opening paragraph - what you offer for weddings, in one or two sentences */}
        Sound of Ibiza offers high quality, impactful audio for weddings and engagement parties in North Plainfield, Somerset County, and throughout central New Jersey. This gives brides and grooms (and fiancés!) an economical way to bring music and announcements to their event without investing in an entire DJ setup.
      </p>

      <section>
        <h2>Microphones</h2>
        <p>
          We offer both wired and wireless microphones based on your needs. Wireless microphones are great for providing a dynamic environment where you can easily pass the mic to your friends and family.
        </p>
      </section>

      <section>
        <h2>Indoor and outdoor venues</h2>
        <p>
          Our speakers, microphone and Bluetooth kits can be rented for both indoor and outdoor venues. Make sure you have a tent if rain is forecasted!
        </p>
      </section>

      <section>
        <h2>Delivery, setup and teardown</h2>
        <p>
          {/* TODO: Arrival time, how long setup and teardown take, what you work around */}
          Sound of Ibiza performs set up and teardown of its events, providing the opportunity to also give renters the low-down on how to use. We offer support during your ceremony as well, either via phone or in-person if requested.
        </p>
      </section>

      <section>
        <h2>What's included</h2>
        <p>
          {/* TODO: What the base price includes and what costs extra */}
          The base price of $120 for a high quality, stereo PA system for music and voice, with an additional $299 for the inclusion of an 18" subwoofer. We recommend the subwoofer for events of greater than 40 people, especially if you and your bride or groom are music lovers! It will work great for pop, rap, EDM, bachata and reggaeton!
        </p>
      </section>
      <section>
        <h2>A recent wedding</h2>
        <p>
          We recently provided our speaker system to a wedding in Springfield, NJ! The bride and groom were a pleasure to work with, and the sound was amazing.
        </p>

        <blockquote style={{
          borderLeft: '4px solid #3b82f6',
          paddingLeft: '1.5rem',
          marginTop: '2rem',
          marginBottom: '2rem',
          fontStyle: 'italic',
          color: '#b0b0b0'
        }}>
          <p>
            Sound of Ibiza was a pleasure to deal with for my wedding reception this past weekend. He explained everything in detail to those making speeches/ controlling music. He was communicative throughout the booking process, delivery & set up was a breeze and all of the equipment was in great condition. Would recommend Sound of Ibiza to anyone in need of speaker rentals!
          </p>
          <footer style={{
            marginTop: '1rem',
            fontSize: '0.9rem',
            fontStyle: 'normal'
          }}>
            — Emily
          </footer>
        </blockquote>
      </section>

      <section>
        <h2>Wedding sound questions</h2>
        <div>
          <h3 style={{ color: '#e0e0e0', textAlign: 'center', fontWeight: 400 }}>
            How early do you arrive to set up?
          </h3>
          <p>You decide. If you need us to start early, we'll work with you on your schedule</p>
        </div>
        <div>
          <h3 style={{ color: '#e0e0e0', textAlign: 'center', fontWeight: 400 }}>
            Do you have Bluetooth?
          </h3>
          <p>Yes! Bluetooth comes free on all rentals.</p>
        </div>
        <div>
          <h3 style={{ color: '#e0e0e0', textAlign: 'center', fontWeight: 400 }}>
            How much is the deposit?
          </h3>
          <p>The deposit is $400</p>
        </div>
        <div>
          <h3 style={{ color: '#e0e0e0', textAlign: 'center', fontWeight: 400 }}>
            What payment methods do you accept?
          </h3>
          <p>We accept Zelle and Venmo, and can accept credit cards as necessary via Stripe</p>
        </div>

      </section>

      <h2>Request a quote for your wedding</h2>
      <RentalForm />
    </div>
  );
}
