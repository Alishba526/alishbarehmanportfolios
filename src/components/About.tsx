
import { Code2, Palette, Rocket, Users, Sparkles, Target, Zap, Heart, Bot } from 'lucide-react';

export const About = () => {
  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Fast & Modern',
      description: 'Lightning-fast applications with cutting-edge technologies',
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'Creative Design',
      description: 'Beautiful, user-centric interfaces with pixel perfection',
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Performance Focused',
      description: 'Optimized for speed, SEO, and accessibility',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'User Experience',
      description: 'Intuitive and engaging digital experiences',
    },
    {
      icon: <Bot className="w-8 h-8" />,
      title: 'Agentic AI Automation',
      description: 'Building intelligent AI-driven workflows & automated digital systems',
    },
  ];

  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-primary transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            About Me
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-blue-500 bg-clip-text text-transparent">
            Crafting Digital Excellence
          </h2>

          {/* 🔥 Your Tagline Added Here */}
          <p className="text-lg md:text-xl font-semibold text-text-normal mb-6">
            Next.js & Python Developer • AI Agent Builder • Automation Specialist • Web Solutions Expert
          </p>

          <div className="w-20 h-1 bg-gradient-to-r from-accent to-blue-500 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center mb-16">
          <div className="space-y-6">
            
            {/* AI Paragraph 1 */}
            <p className="text-lg text-text-normal leading-relaxed">
              Hello! I'm{' '}
              <span className="font-semibold text-accent">
                Alishba Rehman
              </span>
              , a passionate and dedicated Full Stack Web Developer. I specialize in{' '}
              <span className="font-semibold text-accent">
                Next.js, Python, and Agentic AI Automation
              </span>
              . I create modern, responsive and intelligent digital systems that automate workflows
              and deliver real-world impact.
            </p>

            {/* AI Paragraph 2 */}
            <p className="text-lg text-text-normal leading-relaxed">
              💻 Technical Skills: I work with modern web & AI technologies including:
              <span className="font-semibold text-accent">
                {' '}
                Frontend: HTML, CSS, JavaScript, TypeScript, React.js, UI/UX, Tailwind CSS
              </span>
              ,
              <span className="font-semibold text-accent">
                {' '}
                Backend: Next.js API, Node.js, Express.js | Python Automation | Databases:
                MongoDB, Firebase, Firestore | AI: Agentic AI, automation pipelines, API-powered
                AI workflows | Others: GitHub, Deployment, System Optimization
              </span>
              .
            </p>

            {/* AI Paragraph 3 */}
            <p className="text-lg text-text-normal leading-relaxed">
              🎓 Education: Currently studying at{' '}
              <span className="font-semibold text-accent">
                GIAIC IT Training (GIAIC-IT)
              </span>
              . I am passionate about{' '}
              <span className="font-semibold text-accent">
                AI-driven systems, automation, Next.js performance engineering, and scalable web applications
              </span>
              . My goal is to create powerful, intelligent, and seamless digital experiences.
            </p>
          </div>

          {/* Stats Section */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-accent to-blue-500 rounded-2xl p-6 text-center transform hover:scale-105 transition-transform duration-300 shadow-lg">
                <div className="text-3xl font-bold text-background mb-2">3+</div>
                <div className="text-background/90 text-sm font-medium">Years Experience</div>
              </div>
              <div className="bg-gradient-to-br from-accent to-blue-500 rounded-2xl p-6 text-center transform hover:scale-105 transition-transform duration-300 shadow-lg">
                <div className="text-3xl font-bold text-background mb-2">30+</div>
                <div className="text-background/90 text-sm font-medium">Projects Done</div>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-accent rounded-2xl p-6 text-center transform hover:scale-105 transition-transform duration-300 shadow-lg">
                <div className="text-3xl font-bold text-background mb-2">80%</div>
                <div className="text-background/90 text-sm font-medium">Client Satisfaction</div>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-accent rounded-2xl p-6 text-center transform hover:scale-105 transition-transform duration-300 shadow-lg">
                <div className="text-3xl font-bold text-background mb-2">∞</div>
                <div className="text-background/90 text-sm font-medium">Creativity</div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 bg-primary backdrop-blur-sm rounded-2xl border border-primary hover:bg-gradient-to-br hover:from-accent hover:to-blue-500 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:-translate-y-2 hover:border-transparent"
            >
              <div className="text-accent group-hover:text-background transition-colors duration-300 mb-4 transform group-hover:scale-110">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-text-bright group-hover:text-background transition-colors duration-300 mb-3">
                {feature.title}
              </h3>
              <p className="text-text-muted group-hover:text-background/90 transition-colors duration-300 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
