import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import ExperiencePage from './pages/ExperiencePage';
import NotFound from './pages/NotFound';
import Footer from './components/Footer';
import Nav from './components/Nav';
import { liveExperiences } from './data/experiences';

// Each project is a route rather than a modal, so it has a URL a crawler can
// reach and the prerender step can render to static HTML.
const Chrome = ({ children }) => (
  <>
    <Nav />
    <main id="main">{children}</main>
    <Footer />
  </>
);

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        {liveExperiences.map((e) => (
          <Route
            key={e.slug}
            path={e.url}
            // The key belongs on the component, not just the Route. Without it
            // React reconciles one ExperiencePage instance across every project,
            // so the carousel index survives the navigation and you land on
            // image 7 of the next project — or on nothing, if it has fewer.
            element={<Chrome><ExperiencePage key={e.slug} experience={e} /></Chrome>}
          />
        ))}
        <Route path="*" element={<Chrome><NotFound /></Chrome>} />
      </Routes>
    </>
  );
}
