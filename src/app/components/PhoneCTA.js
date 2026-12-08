'use client';

export default function PhoneCTA({ phoneNumber = "(908) 555-0123" }) {
  return (
    <div style={{
      textAlign: 'center',
      margin: '1.5rem 0',
      padding: '1rem',
      backgroundColor: '#1a1a1a',
      border: '1px solid #333',
      borderRadius: '8px'
    }}>
      <p style={{
        margin: '0 0 0.75rem 0',
        fontSize: '0.9rem',
        color: '#b0b0b0'
      }}>
        Prefer to talk? Call or text us:
      </p>
      <a
        href={`tel:${phoneNumber.replace(/\D/g, '')}`}
        style={{
          display: 'inline-block',
          fontSize: '1.5rem',
          fontWeight: '600',
          color: '#4285f4',
          textDecoration: 'none',
          padding: '0.5rem 1.5rem',
          backgroundColor: '#0a0a0a',
          borderRadius: '6px',
          border: '2px solid #4285f4',
          transition: 'all 0.2s'
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.backgroundColor = '#4285f4';
          e.currentTarget.style.color = 'white';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.backgroundColor = '#0a0a0a';
          e.currentTarget.style.color = '#4285f4';
        }}
      >
        📞 {phoneNumber}
      </a>
      <p style={{
        margin: '0.75rem 0 0 0',
        fontSize: '0.8rem',
        color: '#888'
      }}>
        we'll reply within 2 hours
      </p>
    </div>
  );
}
