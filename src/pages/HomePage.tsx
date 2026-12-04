import Hero from '../components/Hero';
import About from '../components/About';
import Education from '../components/Education';
import Teachers from '../components/Teachers';
import News from '../components/News';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Education showMoreLink />
      <Teachers />
      <News />
      <Gallery compact />
      <Contact />
    </>
  );
}
