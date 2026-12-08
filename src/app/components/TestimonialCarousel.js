'use client';

import { useState, useEffect } from 'react';

const testimonials = [
  {
    text: "Vincent was phenomenal! He was always super communicative and dedicated to making sure the rental went perfect. I rented out his 18 inch Subwoofer for my film festival, Short Cuts. It was perfect!",
    author: "Mike S.",
    location: "Denville, NJ",
    highlight: "Film Festival"
  },
  {
    text: "Vincent was a pleasure to deal with for my wedding reception this past weekend. He explained everything in detail to those making speeches/controlling music. All of the equipment was in great condition.",
    author: "Emily C.",
    location: "Springfield, NJ",
    highlight: "Wedding"
  },
  {
    text: "Vincent was prompt, professional and his sound equipment worked perfectly. Definitely hiring him again.",
    author: "Jim T.",
    location: "Wharton, NJ",
    highlight: "Birthday Party"
  },
  {
    text: "Absolute professionals. Prompt response and great service. The speakers and mic we rented were great and worked perfectly for our party. Highest recommendation.",
    author: "Steve O.",
    location: "Brielle, NJ",
    highlight: "Corporate Event"
  }
];

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        setIsVisible(true);
      }, 300);
    }, 8000); // Change every 8 seconds

    return () => clearInterval(interval);
  }, []);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div style={{
      maxWidth: '700px',
      margin: '2rem auto',
      padding: '1.5rem',
      backgroundColor: '#1a1a1a',
      borderLeft: '4px solid #4285f4',
      borderRadius: '4px',
      transition: 'opacity 0.3s ease-in-out',
      opacity: isVisible ? 1 : 0.7,
      minHeight: '220px',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{ 
        fontSize: '0.75rem', 
        color: '#4285f4', 
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        marginBottom: '0.5rem'
      }}>
        {currentTestimonial.highlight}
      </div>
      <p style={{ 
        fontSize: '0.95rem', 
        lineHeight: '1.6',
        fontStyle: 'italic',
        color: '#e0e0e0',
        margin: '0 0 1rem 0',
        flex: '1',
        overflow: 'hidden',
        display: '-webkit-box',
        WebkitLineClamp: 4,
        WebkitBoxOrient: 'vertical'
      }}>
        "{currentTestimonial.text}"
      </p>
      <div style={{ 
        fontSize: '0.85rem', 
        color: '#b0b0b0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <span style={{ fontWeight: '600' }}>
            - {currentTestimonial.author}
          </span>
          <span style={{ fontSize: '0.75rem', color: '#888' }}>
            {currentTestimonial.location}
          </span>
        </div>
        <span style={{ color: '#fbbc04' }}>★★★★★</span>
      </div>
      <div style={{
        display: 'flex',
        gap: '0.5rem',
        justifyContent: 'center',
        marginTop: '1rem'
      }}>
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setIsVisible(false);
              setTimeout(() => {
                setCurrentIndex(index);
                setIsVisible(true);
              }, 300);
            }}
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              border: 'none',
              backgroundColor: index === currentIndex ? '#4285f4' : '#ddd',
              cursor: 'pointer',
              padding: 0,
              transition: 'background-color 0.3s'
            }}
            aria-label={`Show testimonial ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
