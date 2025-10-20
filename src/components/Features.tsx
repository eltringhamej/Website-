import React from 'react';
import type { FeaturesSection } from '../types.js';

export const Features: React.FC<{ section: FeaturesSection }> = ({ section }) => {
  const containerStyle: React.CSSProperties = {
    padding: '80px 20px',
    backgroundColor: '#f5f5f5'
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

  const getLayoutStyle = (): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      display: 'grid',
      gap: '30px',
      maxWidth: '1200px',
      margin: '0 auto'
    };

    switch (section.layout) {
      case 'grid':
        return {
          ...baseStyle,
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'
        };
      case 'list':
        return {
          ...baseStyle,
          gridTemplateColumns: '1fr'
        };
      case 'cards':
        return {
          ...baseStyle,
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))'
        };
      default:
        return baseStyle;
    }
  };

  const featureCardStyle: React.CSSProperties = {
    backgroundColor: '#ffffff',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s'
  };

  const iconStyle: React.CSSProperties = {
    fontSize: '3rem',
    marginBottom: '15px'
  };

  const featureTitleStyle: React.CSSProperties = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '10px',
    color: '#1a1a2e'
  };

  const featureDescStyle: React.CSSProperties = {
    fontSize: '1rem',
    color: '#666',
    lineHeight: '1.6'
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>{section.sectionTitle}</h2>
      {section.sectionDescription && (
        <p style={descriptionStyle}>{section.sectionDescription}</p>
      )}
      <div style={getLayoutStyle()}>
        {section.features.map((feature, idx) => (
          <div key={idx} style={featureCardStyle}>
            <div style={iconStyle}>{feature.icon}</div>
            <h3 style={featureTitleStyle}>{feature.title}</h3>
            <p style={featureDescStyle}>{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
