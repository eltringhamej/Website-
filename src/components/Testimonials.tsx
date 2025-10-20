import React from 'react';
import type { TestimonialsSection } from '../types.js';

export const Testimonials: React.FC<{ section: TestimonialsSection }> = ({ section }) => {
  const containerStyle: React.CSSProperties = {
    padding: '80px 20px',
    backgroundColor: '#f5f5f5'
  };

  const titleStyle: React.CSSProperties = {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '60px',
    color: '#1a1a2e'
  };

  const testimonialsGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '30px',
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const testimonialCardStyle: React.CSSProperties = {
    backgroundColor: '#ffffff',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    position: 'relative'
  };

  const quoteStyle: React.CSSProperties = {
    fontSize: '1.1rem',
    fontStyle: 'italic',
    marginBottom: '20px',
    color: '#333',
    lineHeight: '1.6'
  };

  const authorInfoStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  };

  const avatarStyle: React.CSSProperties = {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    backgroundColor: '#e94560',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.5rem',
    fontWeight: 'bold'
  };

  const authorDetailsStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column'
  };

  const authorNameStyle: React.CSSProperties = {
    fontWeight: 'bold',
    fontSize: '1rem',
    color: '#1a1a2e'
  };

  const authorRoleStyle: React.CSSProperties = {
    fontSize: '0.9rem',
    color: '#666'
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>{section.sectionTitle}</h2>
      <div style={testimonialsGridStyle}>
        {section.testimonials.map((testimonial, idx) => (
          <div key={idx} style={testimonialCardStyle}>
            <p style={quoteStyle}>"{testimonial.quote}"</p>
            <div style={authorInfoStyle}>
              <div style={avatarStyle}>
                {testimonial.author.charAt(0).toUpperCase()}
              </div>
              <div style={authorDetailsStyle}>
                <span style={authorNameStyle}>{testimonial.author}</span>
                <span style={authorRoleStyle}>
                  {testimonial.role}
                  {testimonial.company && ` at ${testimonial.company}`}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
