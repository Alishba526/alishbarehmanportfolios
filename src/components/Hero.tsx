import { Github, Linkedin, Mail, MessageCircle, Download, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const parallaxStyle = {
    transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse"
          style={{ top: '10%', left: '10%', ...parallaxStyle }}
        />
        <div
          className="absolute w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse"
          style={{ top: '60%', right: '10%', ...parallaxStyle, animationDelay: '1s' }}
        />
        <div
          className="absolute w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse"
          style={{ bottom: '10%', left: '50%', ...parallaxStyle, animationDelay: '2s' }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20 rounded-full backdrop-blur-sm animate-fade-in">
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-accent text-sm font-medium">Available for Freelance Work</span>
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in-up">
          <span className="bg-gradient-to-r from-accent to-blue-500 bg-clip-text text-transparent">
            Alishba Rehman
          </span>
        </h1>

        <p className="text-xl sm:text-2xl md:text-3xl text-text-normal mb-4 animate-fade-in-up animation-delay-200 font-light">
          Creative Full-Stack Developer & UI/UX Designer
        </p>

        <p className="text-lg text-text-muted mb-8 max-w-2xl mx-auto animate-fade-in-up animation-delay-400">
          Turning ideas into visually stunning digital experiences with modern web technologies
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-12 animate-fade-in-up animation-delay-600">
          <a
            href="#contact"
            className="group px-8 py-4 bg-accent text-background rounded-full font-semibold shadow-lg hover:shadow-accent/50 transition-all duration-300 hover:scale-105 flex items-center gap-2"
          >
            Get In Touch
            <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          </a>

          {/* ✅ Correct image path */}
          <a
            href="/Alishba_Rehman_Resume.pdf" // my resume link
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-4 bg-transparent backdrop-blur-sm text-text-bright border-2 border-accent/50 rounded-full font-semibold hover:bg-accent/10 transition-all duration-300 hover:scale-105 flex items-center gap-2"
          >
            Download Resume
            <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-4 animate-fade-in-up animation-delay-800">
          <SocialIcon href="https://github.com/Alishbarehman908" icon={<Github />} label="GitHub" />
          <SocialIcon href="https://www.linkedin.com/in/Alishba-rehman-1b7193361" icon={<Linkedin />} label="LinkedIn" />
          <SocialIcon href="https://x.com/AlishbaReh30053" icon={<X />} label="X" />
          <SocialIcon href="mailto:alishbarehman526@gmail.com" icon={<Mail />} label="Email" />
          <SocialIcon href="https://wa.me/923158454839" icon={<MessageCircle />} label="WhatsApp" />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-accent rounded-full animate-scroll-down" />
        </div>
      </div>
    </section>
  );
};

const SocialIcon = ({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-accent text-text-bright transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/50"
    aria-label={label}
  >
    {icon}
  </a>
);

