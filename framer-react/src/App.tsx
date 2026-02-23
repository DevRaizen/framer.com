import Nav from './components/Nav';
import Hero from './components/Hero';
import PortfolioSection from './components/PortfolioSection';
import DesignCanvasSection from './components/DesignCanvasSection';
import PublishSection from './components/PublishSection';
import BuildSitesSection from './components/BuildSitesSection';
import PowerfullySimpleSection from './components/PowerfullySimpleSection';
import TestimonialsSection from './components/TestimonialsSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-white text-gray-900 antialiased">
      <Nav />
      <main>
        <Hero />
        <PortfolioSection />
        <DesignCanvasSection />
        <PublishSection />
        <BuildSitesSection />
        <PowerfullySimpleSection />
        <TestimonialsSection />
        <CTASection />
        <Footer />
      </main>
    </div>
  );
}

export default App;
