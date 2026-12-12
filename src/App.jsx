import { Fragment } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import LanguagesHobbies from './components/LanguagesHobbies';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { createMotivationTicker } from './components/MotivationTicker';

const sections = [
  Hero,
  About,
  Experience,
  Education,
  Projects,
  Skills,
  Certificates,
  LanguagesHobbies,
  Contact,
];

function App() {
  return (
    <div className="portfolio-shell relative min-h-screen overflow-x-hidden bg-[#08090d] text-[#f4f1ed]">
      <div className="relative z-10">
        <Navbar />
        <main className="pt-24">
          {sections.map((Section, index) => (
            <Fragment key={Section.name}>
              <Section />
              {index < sections.length - 1 && createMotivationTicker(index)}
            </Fragment>
          ))}
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
