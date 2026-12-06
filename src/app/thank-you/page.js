export const metadata = {
  title: 'Request Received | Premium Event Sound Rental',
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <div className="container">
      <h1>Request Received!</h1>
      <p>Thank you for your rental request. We'll be in touch shortly.</p>
      <p style={{ textAlign: 'center', color: '#b0b0b0', fontSize: '0.9rem', marginTop: '2rem', fontStyle: 'italic' }}>
        Serving North Plainfield, NJ &amp; surrounding areas
      </p>
    </div>
  );
}
