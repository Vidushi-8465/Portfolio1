import Nav from './components/Nav.jsx';
import Cursor from './components/Cursor.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer>
        <div className="wrap foot">
          <span>© {new Date().getFullYear()} Vidushi Bhardwaj</span>
          <a href="#home" className="mono">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
