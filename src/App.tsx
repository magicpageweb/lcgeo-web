import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Differentials from './components/Differentials';
import Coverage from './components/Coverage';
import Process from './components/Process';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';

export default function App() {
  return (
    <div className="min-h-screen bg-lightbg text-darkgray font-sans selection:bg-medium selection:text-white" id="main-app-container">
      {/* Premium Transparent/Blurred Sticky Navigation Header */}
      <Header />

      {/* Main Sections */}
      <main>
        {/* Full-screen Hero Banner with Geodetic coordinate radar sweep & elevation profiles */}
        <Hero />
        
        {/* Company History Chronology (Desde 2007 timeline) */}
        <About />
        
        {/* Expanded Services Catalog Bento Grid (Topografia, Georref Lei 10.267/01, etc.) */}
        <Services />
        
        {/* Gallery Section */}
        <Gallery />
        
        {/* Operational pillars & technology differentials */}
        <Differentials />
        
        {/* Coverage geographic grid details centered on Santa Cruz do Sul and Herveiras */}
        <Coverage />
        
        {/* Five chronological steps of surveying projects */}
        <Process />
        
        {/* High-speed lead generation conversion banner */}
        <CTA />
        
        {/* Direct coordinate fields contact form & mailboxes directory */}
        <Contact />
      </main>

      {/* Polish footer including structural coordinates references */}
      <Footer />

      {/* Floating Premium WhatsApp Widget */}
      <WhatsAppWidget />
    </div>
  );
}
