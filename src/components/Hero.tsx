import React from 'react';
import type { HeroSection } from '../types.js';

export const Hero: React.FC<{ section: HeroSection }> = ({ section }) => {
  const style: React.CSSProperties = {
    backgroundColor: section.backgroundColor || '#1a1a2e',
    color: '#ffffff',
    padding: '80px 20px',
    textAlign: 'center',
    minHeight: '500px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  };

  const headlineStyle: React.CSSProperties = {
    fontSize: '3.5rem',
    fontWeight: 'bold',
    marginBottom: '20px',
    maxWidth: '800px'
  };

  const subheadlineStyle: React.CSSProperties = {
    fontSize: '1.5rem',
    marginBottom: '40px',
    maxWidth: '600px',
    opacity: 0.9
  };

  const buttonStyle: React.CSSProperties = {
    backgroundColor: '#e94560',
    color: '#ffffff',
    padding: '15px 40px',
    fontSize: '1.2rem',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-block',
    transition: 'transform 0.2s',
  };

  return (
    <div style={style}>
      <h1 style={headlineStyle}>{section.headline}</h1>
      <p style={subheadlineStyle}>{section.subheadline}</p>
      <a href={section.ctaLink} style={buttonStyle}>
        {section.ctaText}
      </a>
    </div>
  );
};
