import { useTheme } from "./hooks/useTheme";
import Navbar from "./components/sections/Navbar";
import Hero from "./components/sections/Hero";
import TechMarquee from "./components/sections/TechMarquee";
import About from "./components/sections/About";
import Services from "./components/sections/Services";
import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import ProcessTimeline from "./components/sections/ProcessTimeline";
import Education from "./components/sections/Education";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";
import ScrollProgress from "./components/ScrollProgress";
import ScrollToTop from "./components/ScrollToTop";
import ParticleBackground from "./components/ParticleBackground";

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen">
      <ParticleBackground />
      <ScrollProgress />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <TechMarquee />
      <About />
      <Services />
      <Skills />
      <Experience />
      <Projects />
      <ProcessTimeline />
      <Education />
      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
