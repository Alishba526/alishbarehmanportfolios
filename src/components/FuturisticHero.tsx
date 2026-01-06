import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, MessageCircle, Download, Sparkles, ArrowRight, X } from 'lucide-react';
import { ParticlesBackground } from './ParticlesBackground';
import { useTypingEffect } from '../hooks/useTypingEffect';

export const FuturisticHero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  const typedName = useTypingEffect("Alishba Rehman", 150);
  const typedRole = useTypingEffect("Creative Web and Agentic AI Developer & UI / UX Designer", 80);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const parallaxStyle = {
    transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
    transition: 'transform 0.3s ease-out',
  };

  const reverseParallaxStyle = {
    transform: `translate(${-mousePosition.x * 0.5}px, ${-mousePosition.y * 0.5}px)`,
    transition: 'transform 0.3s ease-out',
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <ParticlesBackground />

      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute w-[800px] h-[800px] rounded-full blur-[120px] animate-pulse-slow"
          style={{
            background: 'radial-gradient(circle, rgba(100, 255, 218, 0.3) 0%, transparent 70%)',
            top: '10%',
            left: '10%',
            ...parallaxStyle,
          }}
        />
        <div
          className="absolute w-[600px] h-[600px] rounded-full blur-[100px] animate-pulse-slow"
          style={{
            background: 'radial-gradient(circle, rgba(100, 255, 218, 0.2) 0%, transparent 70%)',
            top: '50%',
            right: '10%',
            animationDelay: '1s',
            ...reverseParallaxStyle,
          }}
        />
        <div
          className="absolute w-[700px] h-[700px] rounded-full blur-[110px] animate-pulse-slow"
          style={{
            background: 'radial-gradient(circle, rgba(100, 255, 218, 0.1) 0%, transparent 70%)',
            bottom: '0%',
            left: '40%',
            animationDelay: '2s',
            ...parallaxStyle,
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className={`space-y-8 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 rounded-full backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-accent animate-spin-slow" />
              <span className="text-accent text-sm font-medium">Available for Freelance Work</span>
            </div>

            <div>
              <h2 className="text-2xl md:text-3xl text-accent font-light mb-2 tracking-wide">
                Hi, I'm
              </h2>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4 min-h-[1.2em]">
                <span className="bg-gradient-to-r from-accent to-blue-500 bg-clip-text text-transparent animate-gradient">
                  {typedName}
                  <span className="animate-blink">|</span>
                </span>
              </h1>
              <p className="text-2xl md:text-3xl lg:text-4xl text-text-normal font-light leading-relaxed min-h-[2.4em]">
                {typedRole}
                {typedRole.length < "Creative Web Developer & Designer".length && (
                  <span className="animate-blink">|</span>
                )}
              </p>
            </div>

            <p className="text-lg text-text-muted leading-relaxed max-w-xl">
              Turning ideas into <span className="text-accent font-semibold">visually stunning</span> digital experiences with cutting-edge web technologies and creative design.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="group relative px-8 py-4 bg-accent text-background rounded-full font-semibold overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-accent/50"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Let's Connect
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-accent to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>

              <a
                href="/Alishba_Rehman_Resume.pdf" // my resume link
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 bg-transparent backdrop-blur-sm text-text-bright border-2 border-accent/50 rounded-full font-semibold hover:bg-accent/10 hover:border-accent transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/30 flex items-center gap-2"
              >
                Download Resume
                <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </a>
            </div>

            <div className="flex gap-3 pt-4">
              <SocialIcon href="https://github.com/Alishba526" icon={<Github />} label="GitHub" />
              <SocialIcon href="https://www.linkedin.com/in/alishba-rehman-29074821a/" icon={<Linkedin />} label="LinkedIn" />
              <SocialIcon href="https://x.com/AlishbaReh30053" icon={<X />} label="X" />
              <SocialIcon href="mailto:alishbarehman526@gmail.com" icon={<Mail />} label="Email" />
              <SocialIcon href="https://wa.me/923158454839" icon={<MessageCircle />} label="WhatsApp" />
            </div>
          </div>

          <div className={`relative transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
            <div className="relative w-full max-w-lg mx-auto" style={reverseParallaxStyle}>
              <div className="absolute inset-0 bg-gradient-to-r from-accent via-blue-500 to-purple-500 rounded-full blur-3xl opacity-30 animate-pulse-slow" />

              <div className="relative aspect-square">
                <div className="absolute inset-0 rounded-full border-4 border-accent/30 animate-spin-slow" />
                <div className="absolute inset-4 rounded-full border-4 border-blue-500/20 animate-spin-reverse" />
                <div className="absolute inset-8 rounded-full border-4 border-purple-500/10 animate-spin-slow" />

                <div className="absolute inset-12 rounded-full overflow-hidden border-4 border-accent/50 shadow-2xl shadow-accent/50 backdrop-blur-sm bg-gradient-to-br from-accent/20 to-blue-500/20 animate-float">
                  <img
                    src="/images/alishba.jpeg"  //MY PICTURE
                    alt="Alishba Rehman"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
                </div>

                <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-accent to-blue-500 rounded-full flex items-center justify-center animate-bounce-slow shadow-xl shadow-accent/50">
                  <Sparkles className="w-12 h-12 text-background animate-spin-slow" />
                </div>

                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-purple-500 to-accent rounded-full flex items-center justify-center animate-pulse-slow shadow-xl shadow-purple-500/50">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-text-bright">3+</div>
                    <div className="text-xs text-text-bright/80">Years</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
        <div className="w-6 h-10 border-2 border-accent rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-accent rounded-full animate-scroll-down shadow-lg shadow-accent/50" />
        </div>
      </div>
    </section>
  );
};

const SocialIcon = ({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="group p-3 bg-white/5 backdrop-blur-sm rounded-full border border-cyan-500/30 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-500 hover:border-transparent text-slate-300 hover:text-white transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/50"
    aria-label={label}
  >
    {icon}
  </a>
);

