import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Skills from '../components/Skills.jsx';
import Projects from '../components/Projects.jsx';
import Experience from '../components/Experience.jsx';
import Education from '../components/Education.jsx';
import Certifications from '../components/Certifications.jsx';
import Contact from '../components/Contact.jsx';

export default function Home() {
  return (
    <main className="wrap" id="top">
      <Hero /><About /><Skills /><Projects /><Experience /><Education /><Certifications /><Contact />
    </main>
  );
}