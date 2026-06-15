import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <main className="bg-dark min-h-screen text-light selection:bg-primary selection:text-dark">
      <Navbar />
      <Hero />
      <div className="bg-card w-full h-px opacity-50"></div>
      <About />
      <div className="bg-card w-full h-px opacity-50"></div>
      <Skills />
      <div className="bg-card w-full h-px opacity-50"></div>
      <Services />
      <div className="bg-card w-full h-px opacity-50"></div>
      <Portfolio />
      <div className="bg-card w-full h-px opacity-50"></div>
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
