import Nav from '../components/Nav';
import { useDocumentHead } from '../hooks/useDocumentHead';
import Hero from '../components/Hero';
import { Marquee } from '../components/Marquee';
import { ClientLogos } from '../components/ClientLogos';
import { FeaturedShowcase } from '../components/FeaturedShowcase';
import { ArchiveList } from '../components/ArchiveList';
import { AboutSection } from '../components/AboutSection';
import { HighlightsStrip } from '../components/HighlightsStrip';
import Footer from '../components/Footer';

export default function Home() {
  useDocumentHead(
    'Benja Juster — Experiential Creative Leader',
    'Benja Juster is an experiential creative lead with 15 years of large-scale brand experiences for Google, Apple, Riot Games, PepsiCo, and Stripe.'
  );
  return (
    <>
      <Nav />
      <main id="main">
      <Hero />
      <Marquee />
      <ClientLogos />
      <FeaturedShowcase />
      <ArchiveList />
      <AboutSection />
      <HighlightsStrip />
      </main>
      <Footer />
    </>
  );
}
