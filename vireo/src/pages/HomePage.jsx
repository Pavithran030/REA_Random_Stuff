import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { AccessGapSection } from '../components/AccessGapSection';
import { EveryoneSection } from '../components/EveryoneSection';
import { GuaranteesSection } from '../components/GuaranteesSection';
import { EngineSection } from '../components/EngineSection';
import { LabsSection } from '../components/LabsSection';
import { PartnersMarquee } from '../components/PartnersMarquee';
import { CtaSection } from '../components/CtaSection';

export function HomePage({ reducedMotion, onNavigate }) {
  return (
    <>
      <HeroSection reducedMotion={reducedMotion} onNavigate={onNavigate} />
      <AccessGapSection reducedMotion={reducedMotion} />
      <EveryoneSection reducedMotion={reducedMotion} />
      <GuaranteesSection onNavigate={onNavigate} />
      <EngineSection />
      <LabsSection reducedMotion={reducedMotion} onNavigate={onNavigate} />
      <PartnersMarquee />
      <CtaSection reducedMotion={reducedMotion} onNavigate={onNavigate} />
    </>
  );
}
