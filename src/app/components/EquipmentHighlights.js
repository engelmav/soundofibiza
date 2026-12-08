'use client';

/**
 * Optional component for highlighting specific equipment types
 * Addresses search queries: "microphone rental", "speaker rental", "subwoofer rental"
 * 
 * To use: Import and add to page.js between DailyRandomizer and TestimonialCarousel
 */

export default function EquipmentHighlights() {
  const equipment = [
    {
      name: 'Premium Speakers',
      model: 'Mackie Thump Series',
      ideal: 'Weddings, Parties, Events up to 150 people',
      icon: '🔊'
    },
    {
      name: 'Wireless Microphones',
      model: 'Professional-grade',
      ideal: 'Speeches, Toasts, Presentations',
      icon: '🎤'
    },
    {
      name: 'Subwoofers',
      model: '18" Deep Bass',
      ideal: 'Dance floors, Film festivals, Concerts',
      icon: '🎵'
    }
  ];

  return (
    <div style={{
      margin: '2rem auto',
      maxWidth: '800px'
    }}>
      <h3 style={{
        textAlign: 'center',
        fontSize: '1.3rem',
        marginBottom: '1.5rem',
        color: '#333'
      }}>
        Professional Audio Equipment
      </h3>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1rem',
        padding: '0 1rem'
      }}>
        {equipment.map((item, index) => (
          <div
            key={index}
            style={{
              padding: '1.25rem',
              backgroundColor: '#fff',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              cursor: 'default'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#4285f4';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(66, 133, 244, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#e0e0e0';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
              {item.icon}
            </div>
            <h4 style={{
              fontSize: '1rem',
              fontWeight: '600',
              margin: '0 0 0.25rem 0',
              color: '#333'
            }}>
              {item.name}
            </h4>
            <p style={{
              fontSize: '0.8rem',
              color: '#4285f4',
              margin: '0 0 0.75rem 0',
              fontWeight: '500'
            }}>
              {item.model}
            </p>
            <p style={{
              fontSize: '0.85rem',
              color: '#666',
              margin: 0,
              lineHeight: '1.4'
            }}>
              {item.ideal}
            </p>
          </div>
        ))}
      </div>
      <p style={{
        textAlign: 'center',
        fontSize: '0.85rem',
        color: '#888',
        marginTop: '1rem',
        fontStyle: 'italic'
      }}>
        All rentals include cables, stands, and setup assistance
      </p>
    </div>
  );
}
