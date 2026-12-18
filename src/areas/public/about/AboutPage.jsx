import AboutBanner from './AboutBanner/AboutBanner';
import AboutPhoto from './AboutPhoto/AboutPhoto';
import AboutContent from './AboutContent/AboutContent';
import InstagramSection from './InstagramSection/InstagramSection';
import StoreSection from './StoreSection/StoreSection';
import { usePageTitle } from '@/shared/hooks/usePageTitle';
import './AboutPage.css';

/**
 * Página "Sobre" (pública): faixa de título + foto da oficina + texto e valores.
 */
export default function AboutPage() {
  usePageTitle('Sobre');
  return (
    <>
      <AboutBanner />
      <section className="about-body fill">
        <div className="container about-body__grid">
          <AboutPhoto />
          <AboutContent />
        </div>
      </section>
      <InstagramSection />
      <StoreSection />
    </>
  );
}