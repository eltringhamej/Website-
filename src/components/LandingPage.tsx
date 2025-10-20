import React from 'react';
import type { LandingPage as LandingPageType } from '../types.js';
import { Hero } from './Hero.js';
import { Features } from './Features.js';
import { Pricing } from './Pricing.js';
import { Testimonials } from './Testimonials.js';
import { CTA } from './CTA.js';
import { Footer } from './Footer.js';

export const LandingPage: React.FC<{ landingPage: LandingPageType }> = ({ landingPage }) => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', margin: 0, padding: 0 }}>
      {landingPage.sections.map((section, idx) => {
        switch (section.type) {
          case 'hero':
            return <Hero key={idx} section={section} />;
          case 'features':
            return <Features key={idx} section={section} />;
          case 'pricing':
            return <Pricing key={idx} section={section} />;
          case 'testimonials':
            return <Testimonials key={idx} section={section} />;
          case 'cta':
            return <CTA key={idx} section={section} />;
          case 'footer':
            return <Footer key={idx} section={section} />;
          default:
            return null;
        }
      })}
    </div>
  );
};
