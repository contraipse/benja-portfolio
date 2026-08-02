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
    {children}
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
            element={<Chrome><ExperiencePage experience={e} /></Chrome>}
          />
        ))}
        <Route path="*" element={<Chrome><NotFound /></Chrome>} />
      </Routes>
    </>
  );
}
