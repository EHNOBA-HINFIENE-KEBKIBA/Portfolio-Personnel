
import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Competences from './pages/Competences';
import Services from './pages/Services';
import Projects from './components/Projects';
import Contact from './pages/Contact';
import Education from './components/Education';




function App() {
  return (
    <>
      <Header />

      <main>
        <Home />
        <About />
        <Education/>
        <Competences />
        <Services />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
