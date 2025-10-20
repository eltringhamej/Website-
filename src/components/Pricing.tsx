import React from 'react';
import type { PricingSection } from '../types.js';

export const Pricing: React.FC<{ section: PricingSection }> = ({ section }) => {
  const containerStyle: React.CSSProperties = {
    padding: '80px 20px',
    backgroundColor: '#ffffff'
  };

  const titleStyle: React.CSSProperties = {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '20px',
    color: '#1a1a2e'
  };

  const descriptionStyle: React.CSSProperties = {
    fontSize: '1.2rem',
    textAlign: 'center',
    marginBottom: '60px',
    color: '#666',
    maxWidth: '700px',
    margin: '0 auto 60px'
  };

  const tiersContainerStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px',
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const getTierCardStyle = (highlighted?: boolean): React.CSSProperties => ({
    backgroundColor: highlighted ? '#1a1a2e' : '#f9f9f9',
    color: highlighted ? '#ffffff' : '#1a1a2e',
    padding: '40px',
    borderRadius: '12px',
    border: highlighted ? '3px solid #e94560' : '1px solid #e0e0e0',
    transform: highlighted ? 'scale(1.05)' : 'scale(1)',
    boxShadow: highlighted ? '0 10px 30px rgba(0,0,0,0.2)' : '0 4px 6px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s'
  });

  const tierNameStyle: React.CSSProperties = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '10px'
  };

  const priceStyle: React.CSSProperties = {
    fontSize: '3rem',
    fontWeight: 'bold',
    marginBottom: '5px'
  };

  const periodStyle: React.CSSProperties = {
    fontSize: '1rem',
    opacity: 0.7,
    marginBottom: '30px'
  };

  const featuresListStyle: React.CSSProperties = {
    listStyle: 'none',
    padding: 0,
    marginBottom: '30px'
  };

  const featureItemStyle: React.CSSProperties = {
    padding: '10px 0',
    borderBottom: '1px solid rgba(255,255,255,0.1)'
  };

  const getButtonStyle = (highlighted?: boolean): React.CSSProperties => ({
    backgroundColor: highlighted ? '#e94560' : '#1a1a2e',
    color: '#ffffff',
    padding: '12px 30px',
    fontSize: '1rem',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    width: '100%',
    transition: 'opacity 0.2s'
  });

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>{section.sectionTitle}</h2>
      {section.sectionDescription && (
        <p style={descriptionStyle}>{section.sectionDescription}</p>
      )}
      <div style={tiersContainerStyle}>
        {section.tiers.map((tier, idx) => (
          <div key={idx} style={getTierCardStyle(tier.highlighted)}>
            <h3 style={tierNameStyle}>{tier.name}</h3>
            <div style={priceStyle}>{tier.price}</div>
            <div style={periodStyle}>{tier.period}</div>
            <ul style={featuresListStyle}>
              {tier.features.map((feature, fIdx) => (
                <li key={fIdx} style={featureItemStyle}>
                  ✓ {feature}
                </li>
              ))}
            </ul>
            <button style={getButtonStyle(tier.highlighted)}>
              {tier.ctaText}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
