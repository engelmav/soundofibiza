'use client';

import Image from 'next/image';
import Link from 'next/link';

const events = [
  {
    date: 'December 2026',
    location: 'Denville, NJ',
    type: 'Engagement Party',
    title: 'Engagement Party Audio',
    description:
      "Sound of Ibiza delivered and set up pro audio speakers for an exciting and festive engagement party at VIP Events NJ in North Plainfield.",
    images: [
      '/engagement-party-1.jpeg',
      '/engagement-party-2.jpeg'
    ]
  },

  {
    date: 'November 2026',
    location: 'Denville, NJ',
    type: 'Film Festival',
    title: 'Short Cuts Film Festival',
    description:
      "We rented out our 18\" subwoofer for the ShortCuts film festival in Denville, NJ. We worked with Mike to figure out equipment requirements. It was a pleasure working with him and we wertr happy to provide the audio impact he wanted for the films in the festival!",
    images: [
      '/soi-mike-film-festival.webp',
      '/soi-mike-film-festival2.webp'
    ]
  },
  {
    date: 'August 2025',
    location: 'Wharton, NJ',
    type: 'Birthday Party',
    title: 'Birthday Celebration',
    description: 'Set at an Elks lodge in Wharton, Sound of Ibiza furnished speakers and wireless microphone for a birthday party. We were able to accomodate a mix of Bluetooth and wired connections for both laptops and phones at the event.',
  },
  {
    date: 'September 2025',
    location: 'Springfield, NJ',
    type: 'Wedding',
    title: 'Wedding Reception',
    description: 'Here we delivered a pair of pro speakers for a wedding celebration. The couple had it at an Elks lodge in Springfield, NJ. Incredible acoustics!!',
    linkTo: '/wedding-sound-system-rental'
  },
  {
    date: 'August 2024',
    location: 'Brielle, NJ',
    type: 'Corporate Event',
    title: 'Company Party',
    description: 'For a corporate event down in Brielle, Sound of Ibiza delivered speakers for a 40+ people coming together in the summer.',

  },
  {
    date: 'June 2024',
    location: 'Berkeley Heights, NJ',
    type: 'Birthday Party',
    title: "Daughter's Birthday Party",
    description: "We were able to help Katie out with her daughter's birthday party - to provided the sound needed to delight and impress.",

  }
];

export default function RecentEvents() {
  return (
    <div style={{
      margin: '3rem auto 2rem',
      maxWidth: '900px',
      padding: '0 1rem'
    }}>
      <h2 style={{
        textAlign: 'center',
        fontSize: '1.8rem',
        marginBottom: '0.5rem',
        color: '#fff'
      }}>
        Recent Events
      </h2>
      <p style={{
        textAlign: 'center',
        color: '#666',
        fontSize: '0.95rem',
        marginBottom: '2rem'
      }}>
        Professional audio delivered across New Jersey
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1.25rem'
      }}>
        {events.map((event, index) => {
          const CardWrapper = event.linkTo ? Link : 'div';
          const cardProps = event.linkTo 
            ? { href: event.linkTo, style: { textDecoration: 'none', color: 'inherit' } }
            : {};
          
          return (
            <CardWrapper key={index} {...cardProps}>
              <div
                style={{
                  backgroundColor: '#1a1a1a',
                  border: '1px solid #333',
                  borderRadius: '8px',
                  padding: '1.5rem',
                  transition: 'all 0.3s ease',
                  cursor: (event.videoUrl || event.linkTo) ? 'pointer' : 'default'
                }}
                onClick={() => {
                  if (event.videoUrl) {
                    window.open(event.videoUrl, '_blank', 'noopener,noreferrer');
                  }
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#4285f4';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(66, 133, 244, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#333';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
            <div style={{
              fontSize: '0.75rem',
              color: '#4285f4',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              marginBottom: '0.5rem'
            }}>
              {event.type}
            </div>

            <h4 style={{
              fontSize: '1.1rem',
              fontWeight: '600',
              margin: '0 0 0.5rem 0',
              color: '#e0e0e0'
            }}>
              {event.title}
            </h4>

            <p style={{
              fontSize: '0.9rem',
              color: '#b0b0b0',
              margin: '0 0 1rem 0',
              lineHeight: '1.5',
              fontStyle: 'italic'
            }}>
              {event.description}
            </p>

            {event.images && event.images.length > 0 && (
              <div style={{
                display: 'grid',
                gridTemplateColumns: event.images.length === 1 ? '1fr' : 'repeat(2, 1fr)',
                gap: '0.5rem',
                marginBottom: '1rem'
              }}>
                {event.images.map((imagePath, imgIndex) => (
                  <div
                    key={imgIndex}
                    style={{
                      position: 'relative',
                      width: '100%',
                      height: '150px',
                      borderRadius: '4px',
                      overflow: 'hidden'
                    }}
                  >
                    <Image
                      src={imagePath}
                      alt={`${event.title} - Image ${imgIndex + 1}`}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                ))}
              </div>
            )}

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.85rem',
              color: '#888',
              paddingTop: '0.75rem',
              borderTop: '1px solid #333'
            }}>
              <span>{event.location}</span>
              <span>{event.date}</span>
            </div>

            {event.videoUrl && (
              <div style={{
                marginTop: '0.75rem',
                fontSize: '0.8rem',
                color: '#4285f4',
                textAlign: 'center',
                fontWeight: '500'
              }}>
                ▶ Watch Video
              </div>
            )}
          </div>
        </CardWrapper>
          );
        })}
      </div>
    </div>
  );
}
