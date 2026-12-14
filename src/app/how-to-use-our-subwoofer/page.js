import RentalForm from '../RentalForm';
import { abs } from '../../lib/business';

const TITLE = 'How to Use Our Subwoofer | Sound of Ibiza';
const DESCRIPTION =
  'Why you might want a subwoofer for your event, and how to hook one up to your speakers: inputs, outputs, crossover, volume and phase.';
const PATH = '/how-to-use-our-subwoofer';
const VIDEO_ID = 'ZkxbucD9MY4';
const VIDEO_TITLE = 'The how and why of a subwoofer for events';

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
        url: `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`,
        alt: VIDEO_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`],
  },
};

const videoJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: VIDEO_TITLE,
  description: DESCRIPTION,
  thumbnailUrl: `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`,
  uploadDate: '2026-12-09',
  duration: 'PT3M46S',
  contentUrl: `https://www.youtube.com/watch?v=${VIDEO_ID}`,
  embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
  url: abs(PATH),
};

export default function HowToUseOurSubwooferPage() {
  return (
    <div className="container service-page" style={{ maxWidth: '640px' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
      />
      <h1>How to Use Our Subwoofer</h1>

      <div style={{ position: 'relative', paddingTop: '56.25%', margin: '1.5rem 0' }}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}`}
          title={VIDEO_TITLE}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: '8px' }}
        />
      </div>

      <section>
        <h2>Why you might need a subwoofer</h2>
        <p>
          A subwoofer does one specific job: it plays the low tones of your music. If you have rap
          or EDM, you probably want a subwoofer.
        </p>
        <p>
          If you have main speakers but no subwoofer, you at least want speakers with 15-inch
          woofers. If you go smaller than 15-inch woofers on most brands, like EV or Alto, you
          probably won&apos;t hear those low notes, and that affects the experience of your event.
        </p>
        <p>
          The subwoofer gives you that deep hit, the beat in most rap and EDM. It isn&apos;t
          mandatory, but it makes a big difference to the emotional experience of your event and
          its music.
        </p>
      </section>

      <section>
        <h2>Inputs and outputs</h2>
        <p>
          On the back of the sub there are four ports. The top two are labeled Input 1 and Input
          2, which are the same as left and right. The inputs come from your audio source. Normally
          that&apos;s a mixer, but it could even be a Bluetooth device.
        </p>
        <p>
          These are XLR ports. If your device has the small headphone-style jack you see on phones
          (or used to see on Walkmans), you&apos;ll need adapters.
        </p>
        <p>
          Sound goes in through the inputs, passes through the subwoofer, and comes back out
          through the two ports on the bottom.
        </p>
      </section>

      <section>
        <h2>Why the sound comes back out: the crossover</h2>
        <p>
          When sound comes in, all the deep notes, like those in EDM and rap, play through the
          subwoofer. The rest of the notes, the ones that don&apos;t need a big subwoofer, go back
          out through the outputs. This is done by a crossover: it sends the deep sound to the
          subwoofer and everything else to your main speakers.
        </p>
        <p>
          That means you can keep using the main speakers you already have for events. If you need
          more volume and deeper bass, add a subwoofer. It takes the deep notes for itself and sends
          the rest to your mains. You can reuse the mains you have now, or rent additional ones, and
          get the added benefit of the subwoofer.
        </p>
      </section>

      <section>
        <h2>Adjusting the volume</h2>
        <p>
          You may need to adjust the subwoofer&apos;s volume. For example, the sub in the video is
          hooked up to speakers that are quieter than it is. It&apos;s a big PA sub, so it&apos;s
          loud. To even out the sound, it&apos;s turned down a little.
        </p>
        <p>
          You can use a sound measuring device to work out exactly how much to cut, or just do it
          by ear. It&apos;s up to you.
        </p>
      </section>

      <section>
        <h2>Phase alignment</h2>
        <p>
          The phase control is for when you have multiple subwoofers. It lets you make sure they
          aren&apos;t canceling each other out.
        </p>
      </section>

      <h2>Request a quote</h2>
      <RentalForm />
    </div>
  );
}
