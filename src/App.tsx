import { LangProvider } from './i18n/LangContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Research from './pages/Research';
import Works from './pages/Works';
import Skills from './pages/Skills';
import Contact from './pages/Contact';

function App() {
  return (
    <LangProvider>
      <Navbar />
      <main>
        <Home />
        <About />
        <Research />
        <Works />
        <Skills />
        <Contact />
      </main>
      <footer className="wrap footer mono">
        <span>© {new Date().getFullYear()} Kosuke Tokashiki</span>
        <span>Last updated 2026.12</span>
      </footer>
    </LangProvider>
  );
}

export default App;
