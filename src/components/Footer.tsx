import React from 'react';
import type { FooterSection } from '../types.js';

export const Footer: React.FC<{ section: FooterSection }> = ({ section }) => {
  const containerStyle: React.CSSProperties = {
    backgroundColor: '#1a1a2e',
    color: '#ffffff',
    padding: '60px 20px 30px'
  };

  const contentStyle: React.CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const topSectionStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '40px',
    marginBottom: '40px'
  };

  const companyInfoStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  };

  const companyNameStyle: React.CSSProperties = {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    marginBottom: '10px'
  };

  const taglineStyle: React.CSSProperties = {
    fontSize: '1rem',
    opacity: 0.7
  };

  const linksContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  };

  const linkStyle: React.CSSProperties = {
    color: '#ffffff',
    textDecoration: 'none',
    opacity: 0.8,
    transition: 'opacity 0.2s'
  };

  const socialLinksStyle: React.CSSProperties = {
    display: 'flex',
    gap: '15px',
    marginTop: '20px'
  };

  const socialLinkStyle: React.CSSProperties = {
    color: '#ffffff',
    textDecoration: 'none',
    fontSize: '1.5rem',
    opacity: 0.8,
    transition: 'opacity 0.2s'
  };

  const bottomSectionStyle: React.CSSProperties = {
    borderTop: '1px solid rgba(255,255,255,0.1)',
    paddingTop: '20px',
    textAlign: 'center',
    opacity: 0.7,
    fontSize: '0.9rem'
  };

  const getSocialIcon = (platform: string): string => {
    const icons: { [key: string]: string } = {
      twitter: '𝕏',
      linkedin: 'in',
      github: 'GH',
      facebook: 'f'
    };
    return icons[platform] || platform;
  };

  return (
    <div style={containerStyle}>
      <div style={contentStyle}>
        <div style={topSectionStyle}>
          <div style={companyInfoStyle}>
            <div style={companyNameStyle}>{section.companyName}</div>
            {section.tagline && (
              <div style={taglineStyle}>{section.tagline}</div>
            )}
            {section.socialLinks && (
              <div style={socialLinksStyle}>
                {section.socialLinks.twitter && (
                  <a href={section.socialLinks.twitter} style={socialLinkStyle}>
                    {getSocialIcon('twitter')}
                  </a>
                )}
                {section.socialLinks.linkedin && (
                  <a href={section.socialLinks.linkedin} style={socialLinkStyle}>
                    {getSocialIcon('linkedin')}
                  </a>
                )}
                {section.socialLinks.github && (
                  <a href={section.socialLinks.github} style={socialLinkStyle}>
                    {getSocialIcon('github')}
                  </a>
                )}
                {section.socialLinks.facebook && (
                  <a href={section.socialLinks.facebook} style={socialLinkStyle}>
                    {getSocialIcon('facebook')}
                  </a>
                )}
              </div>
            )}
          </div>
          <div style={linksContainerStyle}>
            {section.links.map((link, idx) => (
              <a key={idx} href={link.url} style={linkStyle}>
                {link.text}
              </a>
            ))}
          </div>
        </div>
        <div style={bottomSectionStyle}>
          {section.copyright || `© ${new Date().getFullYear()} ${section.companyName}. All rights reserved.`}
        </div>
      </div>
    </div>
  );
};
