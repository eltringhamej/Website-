import React from 'react';
import type { CTASection } from '../types.js';

export const CTA: React.FC<{ section: CTASection }> = ({ section }) => {
  const containerStyle: React.CSSProperties = {
    backgroundColor: section.backgroundColor || '#e94560',
    color: '#ffffff',
    padding: '80px 20px',
    textAlign: 'center'
  };

  const headlineStyle: React.CSSProperties = {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginBottom: '20px',
    maxWidth: '800px',
    margin: '0 auto 20px'
  };

  const descriptionStyle: React.CSSProperties = {
    fontSize: '1.3rem',
    marginBottom: '40px',
    maxWidth: '600px',
    margin: '0 auto 40px',
    opacity: 0.9
  };

  const buttonsContainerStyle: React.CSSProperties = {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
    flexWrap: 'wrap'
  };

  const primaryButtonStyle: React.CSSProperties = {
    backgroundColor: '#ffffff',
    color: section.backgroundColor || '#e94560',
    padding: '15px 40px',
    fontSize: '1.2rem',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-block',
    fontWeight: 'bold',
    transition: 'transform 0.2s'
  };

  const secondaryButtonStyle: React.CSSProperties = {
    backgroundColor: 'transparent',
    color: '#ffffff',
    padding: '15px 40px',
    fontSize: '1.2rem',
    border: '2px solid #ffffff',
    borderRadius: '8px',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-block',
    transition: 'transform 0.2s'
  };

  return (
    <div style={containerStyle}>
      <h2 style={headlineStyle}>{section.headline}</h2>
      <p style={descriptionStyle}>{section.description}</p>
      <div style={buttonsContainerStyle}>
        <a href={section.primaryButtonLink} style={primaryButtonStyle}>
          {section.primaryButtonText}
        </a>
        {section.secondaryButtonText && section.secondaryButtonLink && (
          <a href={section.secondaryButtonLink} style={secondaryButtonStyle}>
            {section.secondaryButtonText}
          </a>
        )}
      </div>
    </div>
  );
};
