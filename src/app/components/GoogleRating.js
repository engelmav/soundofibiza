'use client';

export default function GoogleRating() {
  return (
    <div style={{ 
      textAlign: 'center', 
      margin: '1rem 0',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '0.5rem'
    }}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '0.5rem',
        fontSize: '1.1rem'
      }}>
        <span style={{ color: '#fbbc04', fontSize: '1.3rem' }}>★★★★★</span>
        <span style={{ fontWeight: '600', color: '#fff' }}>5.0</span>
        <a 
          href="https://www.google.com/search?q=sound+of+ibiza+north+plainfield"
          target="_blank"
          rel="noopener noreferrer"
          style={{ 
            color: '#4285f4',
            textDecoration: 'none',
            fontSize: '0.9rem'
          }}
        >
          (5 Google reviews)
        </a>
      </div>
      <div style={{ 
        fontSize: '0.85rem', 
        color: '#666',
        fontStyle: 'italic'
      }}>
        100% client satisfaction
      </div>
    </div>
  );
}
