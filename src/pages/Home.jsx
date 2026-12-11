import Nav from '../components/Nav';
import { useDocumentHead } from '../hooks/useDocumentHead';
import Hero from '../components/Hero';
import { ClientLogos } from '../components/ClientLogos';
import { FeaturedShowcase } from '../components/FeaturedShowcase';
import { ArchiveList } from '../components/ArchiveList';
import { AboutSection } from '../components/AboutSection';
import { HighlightsStrip } from '../components/HighlightsStrip';
import { SkillsBand } from '../components/SkillsBand';
import { FeaturedIn } from '../components/FeaturedIn';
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
      <ClientLogos />
      <FeaturedShowcase />
      <ArchiveList />
      <SkillsBand />
      <AboutSection />
      <HighlightsStrip />
      <FeaturedIn />
      </main>
      <Footer />
    </>
  );
}
