import { useTheme } from './hooks/useTheme';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { CustomCursor } from './components/CustomCursor';
import { ThemeToggle } from './components/ThemeToggle';
import { BackToTop } from './components/BackToTop';
import { FloatingSocial } from './components/FloatingSocial';
import { FuturisticHero } from './components/FuturisticHero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Certificates } from './components/Certificates';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import Chatbot, { systemPrompt } from './components/Chatbot';

function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300">
      <ScrollProgressBar />
      <CustomCursor />
      <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
      <BackToTop />
      <FloatingSocial />

      <main>
        <FuturisticHero />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      <Chatbot systemPrompt={systemPrompt} />
    </div>
  );
}

export default App;
